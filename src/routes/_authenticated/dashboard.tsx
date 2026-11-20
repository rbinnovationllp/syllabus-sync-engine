import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
export const Route = createFileRoute("/_authenticated/dashboard")({ component: Dashboard });
function Dashboard() {
  return (
    <AppShell title="AI Classes">
      <section className="space-y-8">
        <div className="rounded-2xl bg-slate-950 text-white p-8">
          <p className="text-violet-300">CLASSES 3–12 · ENGLISH & HINDI</p>
          <h1 className="my-4 text-3xl font-bold">Your school’s AI education workspace</h1>
          <p>Plan age-appropriate AI learning, prepare lessons and support your teachers.</p>
          <Button asChild className="mt-6">
            <Link to="/ai-education-premium">Open AI Classes</Link>
          </Button>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          <article className="rounded-xl border p-6 space-y-4">
            <h2 className="text-xl font-semibold">1. Set up your school</h2>
            <p>Create or view your school profile and regional context.</p>
            <Link to="/school/profile" className="underline">
              School profile
            </Link>
          </article>
          <article className="rounded-xl border p-6 space-y-4">
            <h2 className="text-xl font-semibold">2. Choose classes and plans</h2>
            <p>
              Review AI education packages, class access and available trials. School administrators
              manage subscriptions and teacher assignments.
            </p>
            <Link to="/ai-education-premium" className="underline">
              AI Classes and subscriptions
            </Link>
          </article>
          <article className="rounded-xl border p-6 space-y-4">
            <h2 className="text-xl font-semibold">3. Deliver AI classes</h2>
            <p>
              Use your assigned classes to draft annual AI curricula, weekly activities and learning
              checks. Review generated material before teaching.
            </p>
            <Link to="/ai-education-premium" className="underline">
              Teaching workspace
            </Link>
          </article>
        </div>
        <p>
          Starting in India, with regional settings designed to support expansion across Asia. Local
          requirements must be reviewed by each school.
        </p>
        <div className="flex flex-wrap gap-6">
          <Link to="/seats">School members</Link>
          <Link to="/school-storage">School storage</Link>
          <Link to="/account/usage">Billing receipts</Link>
          <Link to="/school-governance">School governance</Link>
        </div>
      </section>
    </AppShell>
  );
}
