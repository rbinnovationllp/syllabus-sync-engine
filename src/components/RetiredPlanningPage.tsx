import { Link } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
export function RetiredPlanningPage() {
  return (
    <AppShell title="AI Classes">
      <section className="mx-auto max-w-xl py-16 space-y-5">
        <h1 className="text-3xl font-bold">This feature is no longer available</h1>
        <p>
          Syllabus Synk now focuses on AI classes and AI curricula for Classes 3–12. Historical
          school records have been preserved.
        </p>
        <Button asChild>
          <Link to="/ai-education-premium">Open AI Classes</Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/dashboard">School workspace</Link>
        </Button>
      </section>
    </AppShell>
  );
}
