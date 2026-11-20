import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { getCurriculumRegistry } from "@/lib/curriculum-registry.functions";
import {
  approvedCurriculumBlockers,
  safeCurriculumSourceUrl,
  trackLabels,
} from "@/lib/curriculum-registry";
import type { CurriculumTrack } from "@/lib/curriculum-registry";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function CurriculumSourceRegistry() {
  const read = useServerFn(getCurriculumRegistry);
  const { data, isPending, isError } = useQuery({
    queryKey: ["curriculum-source-registry"],
    queryFn: () => read(),
    retry: false,
  });
  const [grade, setGrade] = useState("3");
  const [board, setBoard] = useState("CBSE");
  const [year, setYear] = useState("2026-27");
  const [track, setTrack] = useState<CurriculumTrack>("board_aligned");
  if (data?.state === "disabled") {
    return (
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Curriculum sources and review</CardTitle>
          <CardDescription>
            The source registry has not been configured. No curriculum is presented as board-aligned
            until reviewed source editions are published.
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }
  if (isPending)
    return (
      <p role="status" className="mb-4 text-sm text-muted-foreground">
        Loading curriculum sources…
      </p>
    );
  if (isError || !data || data.state === "unavailable") {
    return (
      <p role="status" className="mb-4 text-sm text-muted-foreground">
        Curriculum sources are temporarily unavailable. Existing school mappings remain available.
      </p>
    );
  }
  const editions = data.editions.filter(
    (edition) =>
      edition.grade === Number(grade) &&
      edition.board === board &&
      edition.academic_year === year &&
      edition.track === track,
  );
  const selectClass = "mt-1 block w-full rounded-md border bg-background p-2 text-sm";
  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle>Curriculum sources and review</CardTitle>
        <CardDescription>
          Check the source edition before planning. Source cataloguing and school mapping approval
          do not mean a curriculum has been academically approved.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <label className="text-sm font-medium">
            Class
            <select
              className={selectClass}
              value={grade}
              onChange={(e) => setGrade(e.target.value)}
            >
              {Array.from({ length: 10 }, (_, i) => i + 3).map((value) => (
                <option key={value} value={value}>
                  {value}
                </option>
              ))}
            </select>
          </label>
          <label className="text-sm font-medium">
            Board
            <select
              className={selectClass}
              value={board}
              onChange={(e) => setBoard(e.target.value)}
            >
              {[...new Set(["CBSE", ...data.editions.map((edition) => edition.board)])].map(
                (value) => (
                  <option key={value}>{value}</option>
                ),
              )}
            </select>
          </label>
          <label className="text-sm font-medium">
            Academic year
            <select className={selectClass} value={year} onChange={(e) => setYear(e.target.value)}>
              {[
                ...new Set(["2026-27", ...data.editions.map((edition) => edition.academic_year)]),
              ].map((value) => (
                <option key={value}>{value}</option>
              ))}
            </select>
          </label>
          <label className="text-sm font-medium">
            Curriculum track
            <select
              className={selectClass}
              value={track}
              onChange={(e) => setTrack(e.target.value as CurriculumTrack)}
            >
              {Object.entries(trackLabels).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
        </div>
        <p className="text-sm text-muted-foreground">
          Track B is supplementary RBIL content, not government-prescribed curriculum. No official
          chapter hours are inferred from these records.
        </p>
        <div aria-live="polite" className="space-y-4">
          {!editions.length && <p>No verified mapping is available for this selection yet.</p>}
          {editions.map((edition) => {
            const chapters = data.chapters.filter((chapter) => chapter.edition_id === edition.id);
            return (
              <section key={edition.id} className="rounded-md border p-4">
                <h3 className="font-semibold">
                  {edition.title} · Revision {edition.revision}
                </h3>
                <p className="text-sm">
                  {edition.review_status === "approved"
                    ? "Academic review recorded"
                    : edition.review_status === "withdrawn"
                      ? "Withdrawn"
                      : "Needs academic review"}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">{edition.review_notes}</p>
                {!chapters.length && (
                  <p className="mt-2 text-sm">
                    Chapter mapping has not been reviewed. Teaching generation from this edition is
                    unavailable.
                  </p>
                )}
                {chapters.map((chapter) => {
                  const blockers = approvedCurriculumBlockers(
                    edition,
                    chapter,
                    data.citations,
                    data.sources,
                    { board, academicYear: year, grade: Number(grade), track },
                  );
                  return (
                    <div key={chapter.id} className="mt-4 space-y-2 border-t pt-3">
                      <h4 className="font-medium">{chapter.title}</h4>
                      <p className="text-sm">{chapter.objective_notes}</p>
                      <ul className="list-disc space-y-1 pl-5 text-sm">
                        {data.citations
                          .filter((citation) => citation.chapter_id === chapter.id)
                          .map((citation) => {
                            const source = data.sources.find(
                              (item) => item.id === citation.source_id,
                            );
                            if (!source)
                              return (
                                <li key={citation.source_id}>Source verification incomplete.</li>
                              );
                            const url = safeCurriculumSourceUrl(source.url);
                            return (
                              <li key={source.id}>
                                {url ? (
                                  <a
                                    href={url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="underline"
                                  >
                                    {source.title}
                                  </a>
                                ) : (
                                  source.title
                                )}
                                {" — "}
                                {citation.locator}; checked {source.accessed_on}.{" "}
                                {source.rights_status === "metadata_only"
                                  ? "Metadata/link only; reuse not approved."
                                  : "Usage rights recorded."}
                              </li>
                            );
                          })}
                      </ul>
                      {blockers.length ? (
                        <div className="text-sm">
                          <p className="font-medium">Not available for teaching generation:</p>
                          <ul className="list-disc pl-5">
                            {blockers.map((reason) => (
                              <li key={reason}>{reason}</li>
                            ))}
                          </ul>
                        </div>
                      ) : (
                        <p className="text-sm">
                          Review requirements recorded. Teacher workflow integration is a later
                          phase.
                        </p>
                      )}
                    </div>
                  );
                })}
              </section>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
