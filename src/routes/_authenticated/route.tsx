import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { restoreClientSession } from "@/integrations/supabase/session";

export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async ({ location }) => {
    const session = await restoreClientSession();
    if (!session?.user) throw redirect({ to: "/auth", search: { invite: undefined, redirect: location.href } });
    return { user: session.user };
  },
  component: () => <Outlet />,
});
