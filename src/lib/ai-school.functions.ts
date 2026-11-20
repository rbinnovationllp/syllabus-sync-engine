import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export const getAiSchool = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const member = await context.supabase
      .from("org_members")
      .select("org_id,role")
      .eq("user_id", context.userId)
      .limit(1)
      .maybeSingle();
    if (member.error) throw new Error("School details could not be loaded. Please try again.");
    if (!member.data) return null;
    const school = await context.supabase
      .from("schools")
      .select("id,name,country,state_province,city,board")
      .eq("org_id", member.data.org_id)
      .limit(1)
      .maybeSingle();
    if (school.error) throw new Error("School details could not be loaded. Please try again.");
    return { orgId: member.data.org_id, role: member.data.role, school: school.data };
  });

export const setupAiSchool = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) =>
    z
      .object({
        name: z.string().trim().min(2).max(160),
        country: z.string().trim().min(2).max(80),
        state: z.string().trim().max(100),
        city: z.string().trim().max(100),
        board: z.string().trim().max(100),
      })
      .parse(input),
  )
  .handler(async ({ context, data }) => {
    const { supabase, userId } = context;
    const fail = () =>
      new Error("School setup could not be completed. Please retry or contact support.");
    const membership = await supabase
      .from("org_members")
      .select("org_id,role")
      .eq("user_id", userId)
      .limit(1)
      .maybeSingle();
    if (membership.error) throw fail();
    let orgId = membership.data?.org_id;
    if (membership.data && !["admin", "super_admin", "owner"].includes(membership.data.role))
      throw new Error("Please ask your school administrator to complete school setup.");
    if (!orgId) {
      // Recover a prior partially completed setup without deleting any records.
      const owned = await supabase
        .from("organizations")
        .select("id")
        .eq("owner_id", userId)
        .limit(1)
        .maybeSingle();
      if (owned.error) throw fail();
      orgId = owned.data?.id;
      if (!orgId) {
        const created = await supabase
          .from("organizations")
          .insert({ name: data.name, owner_id: userId })
          .select("id")
          .single();
        if (created.error || !created.data) throw fail();
        orgId = created.data.id;
      }
      // Owner was checked above; never grant membership to an arbitrary supplied organization.
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const joined = await supabaseAdmin
        .from("org_members")
        .upsert(
          { org_id: orgId, user_id: userId, role: "admin" },
          { onConflict: "org_id,user_id", ignoreDuplicates: true },
        );
      if (joined.error) throw fail();
    }
    const existing = await supabase
      .from("schools")
      .select("id")
      .eq("org_id", orgId)
      .limit(1)
      .maybeSingle();
    if (existing.error) throw fail();
    if (existing.data) return { orgId }; // Preserve locked existing profiles.
    const saved = await supabase.from("schools").insert({
      org_id: orgId,
      name: data.name,
      country: data.country,
      state_province: data.state || null,
      city: data.city || null,
      board: data.board || null,
      currency: data.country === "India" ? "INR" : "USD",
    });
    if (saved.error) throw fail();
    return { orgId };
  });
