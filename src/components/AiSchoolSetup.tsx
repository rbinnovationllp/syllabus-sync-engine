import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { getAiSchool, setupAiSchool } from "@/lib/ai-school.functions";
import { AppShell } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
export function AiSchoolSetup() {
  const get = useServerFn(getAiSchool),
    save = useServerFn(setupAiSchool);
  const query = useQuery({ queryKey: ["ai-school"], queryFn: () => get(), retry: false });
  const [form, setForm] = useState({ name: "", country: "India", state: "", city: "", board: "" });
  const [busy, setBusy] = useState(false),
    [error, setError] = useState("");
  return (
    <AppShell title="School profile">
      <section className="mx-auto max-w-xl space-y-5">
        <h1 className="text-3xl font-bold">Your school’s AI classroom</h1>
        <p>
          Create your school account, then choose classes and an AI education package. English and
          Hindi are available in lesson settings. Regional details provide context; they do not
          imply board approval.
        </p>
        {query.isPending ? (
          <p>Loading school profile…</p>
        ) : query.isError ? (
          <p role="alert">
            School details could not be loaded.{" "}
            <button onClick={() => query.refetch()} className="underline">
              Try again
            </button>
          </p>
        ) : query.data?.school ? (
          <div className="rounded-xl border p-6 space-y-4">
            <h2 className="text-xl font-semibold">{query.data.school.name}</h2>
            <p>
              {[query.data.school.city, query.data.school.state_province, query.data.school.country]
                .filter(Boolean)
                .join(", ")}
            </p>
            <p>Curriculum context: {query.data.school.board || "Not specified"}</p>
            <p>Contact your administrator or support to change a verified school profile.</p>
            <Button asChild>
              <Link to="/ai-education-premium">Open AI Classes and plans</Link>
            </Button>
          </div>
        ) : (
          <form
            className="space-y-4"
            onSubmit={async (e) => {
              e.preventDefault();
              setBusy(true);
              setError("");
              try {
                await save({ data: form });
                await query.refetch();
              } catch {
                setError(
                  "School setup could not be completed. Please retry or ask your administrator for help.",
                );
              } finally {
                setBusy(false);
              }
            }}
          >
            {(
              [
                ["name", "School name"],
                ["country", "Country"],
                ["state", "State / province"],
                ["city", "City"],
                ["board", "Curriculum / board context (optional)"],
              ] as const
            ).map(([key, label]) => (
              <div key={key}>
                <Label htmlFor={key}>{label}</Label>
                <Input
                  id={key}
                  value={form[key]}
                  required={key === "name" || key === "country"}
                  maxLength={key === "name" ? 160 : key === "country" ? 80 : 100}
                  onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                />
              </div>
            ))}
            {error && <p role="alert">{error}</p>}
            <Button disabled={busy}>{busy ? "Saving…" : "Create AI school workspace"}</Button>
          </form>
        )}
      </section>
    </AppShell>
  );
}
