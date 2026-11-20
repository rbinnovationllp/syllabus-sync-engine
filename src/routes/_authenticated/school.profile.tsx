import { createFileRoute } from "@tanstack/react-router";
import { AiSchoolSetup } from "@/components/AiSchoolSetup";
export const Route = createFileRoute("/_authenticated/school/profile")({
  component: AiSchoolSetup,
});
