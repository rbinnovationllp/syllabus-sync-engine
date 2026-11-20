/** Curated metadata only. Review eligibility is separate from school mapping approval. */
export type CurriculumTrack = "board_aligned" | "supplementary";
export type CurriculumEdition = {
  id: string;
  track: CurriculumTrack;
  board: string;
  academic_year: string;
  grade: number;
  revision: number;
  title: string;
  review_status: "needs_review" | "approved" | "withdrawn";
  applicability_status: "unverified" | "confirmed" | "conflict";
  review_notes: string;
};
export type CurriculumSource = {
  id: string;
  title: string;
  publisher: string;
  url: string;
  accessed_on: string;
  document_sha256: string | null;
  rights_status: "metadata_only" | "licensed" | "original";
  verification_status: "catalogued" | "verified";
};
export type CurriculumChapter = {
  id: string;
  edition_id: string;
  title: string;
  sequence_no: number;
  review_status: "needs_review" | "approved";
  objective_notes: string;
};
export type CurriculumCitation = {
  chapter_id: string;
  source_id: string;
  locator: string;
};
export type CurriculumRegistry = {
  state: "disabled" | "unavailable" | "ready";
  editions: CurriculumEdition[];
  sources: CurriculumSource[];
  chapters: CurriculumChapter[];
  citations: CurriculumCitation[];
};

export const trackLabels: Record<CurriculumTrack, string> = {
  board_aligned: "Track A · Board-aligned implementation",
  supplementary: "Track B · AI Future Force (supplementary)",
};

export function approvedCurriculumBlockers(
  edition: CurriculumEdition,
  chapter: CurriculumChapter,
  citations: CurriculumCitation[],
  sources: CurriculumSource[],
  selection: { board: string; academicYear: string; grade: number; track: CurriculumTrack },
): string[] {
  const blockers: string[] = [];
  if (chapter.edition_id !== edition.id) blockers.push("Chapter belongs to a different edition.");
  if (edition.board !== selection.board || edition.academic_year !== selection.academicYear ||
      edition.grade !== selection.grade || edition.track !== selection.track) {
    blockers.push("Select the matching board, academic year, class and track.");
  }
  if (edition.review_status !== "approved" || chapter.review_status !== "approved") {
    blockers.push("Academic review is pending or the edition is withdrawn.");
  }
  if (edition.applicability_status !== "confirmed") blockers.push("Curriculum applicability needs review.");
  const references = citations.filter((citation) => citation.chapter_id === chapter.id);
  if (!references.length) blockers.push("Source references are missing.");
  for (const reference of references) {
    const source = sources.find((candidate) => candidate.id === reference.source_id);
    if (!source || !reference.locator.trim() || source.verification_status !== "verified" ||
        !/^[a-f0-9]{64}$/.test(source.document_sha256 ?? "")) {
      blockers.push("Source verification is incomplete.");
    }
    if (!source || source.rights_status === "metadata_only") blockers.push("Content usage rights need review.");
  }
  return [...new Set(blockers)];
}

/** Do not render arbitrary database values as executable links. */
export function safeCurriculumSourceUrl(value: string): string | null {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password ? url.href : null;
  } catch {
    return null;
  }
}
