import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export const getCurriculumRegistry = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { readCurriculumRegistry } = await import("./curriculum-registry.server");
    return readCurriculumRegistry(context.supabase, context.userId);
  });
