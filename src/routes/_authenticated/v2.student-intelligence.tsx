import { createFileRoute } from "@tanstack/react-router";
import { RetiredPlanningPage } from "@/components/RetiredPlanningPage";
export const Route = createFileRoute("/_authenticated/v2/student-intelligence")({
  component: RetiredPlanningPage,
});
