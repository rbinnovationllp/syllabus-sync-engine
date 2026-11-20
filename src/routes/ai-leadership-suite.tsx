import { createFileRoute, redirect } from "@tanstack/react-router";
export const Route = createFileRoute("/ai-leadership-suite")({
  beforeLoad: () => {
    throw redirect({ to: "/ai-education-premium" });
  },
});
