import { supabase } from "@/integrations/supabase/client";

/**
 * Resolves the browser-held session for route guards without making a transient
 * getUser network failure look like an explicit sign-out. Server functions still
 * validate every bearer token before returning protected data.
 */
export async function restoreClientSession() {
  const initial = await supabase.auth.getSession();
  if (initial.error || !initial.data.session) {
    console.info("[auth-session] no persisted session", {
      reason: initial.error ? "session_restore_error" : "session_missing",
    });
    return null;
  }

  const expiresAt = (initial.data.session.expires_at ?? 0) * 1000;
  // This is the normal Supabase refresh path, not an expiry extension. Refresh
  // only sessions that are about to expire so a protected route has a usable
  // bearer token before its first server-function request.
  if (expiresAt > Date.now() + 30_000) return initial.data.session;

  const refreshed = await supabase.auth.refreshSession();
  if (refreshed.error || !refreshed.data.session) {
    console.info("[auth-session] persisted session refresh failed", {
      reason: refreshed.error ? "refresh_error" : "refresh_missing",
    });
    return null;
  }
  console.info("[auth-session] persisted session refreshed", { reason: "near_expiry" });
  return refreshed.data.session;
}
