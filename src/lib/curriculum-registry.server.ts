import type { CurriculumRegistry } from "./curriculum-registry";

const empty = (state: CurriculumRegistry["state"]): CurriculumRegistry => ({
  state, editions: [], sources: [], chapters: [], citations: [],
});

// User-scoped client: never read registry data using the service-role bypass.
// New tables are deliberately isolated until generated Supabase types are refreshed.
export async function readCurriculumRegistry(supabase: any, userId: string): Promise<CurriculumRegistry> {
  if (process.env.CURRICULUM_REGISTRY_ENABLED !== "true") return empty("disabled");
  const membership = await supabase.from("org_members").select("org_id")
    .eq("user_id", userId).limit(1).maybeSingle();
  if (membership.error || !membership.data) throw new Error("A school membership is required to view curriculum sources.");
  const results = await Promise.all([
    supabase.from("curriculum_editions").select("id,track,board,academic_year,grade,revision,title,review_status,applicability_status,review_notes").order("grade").limit(200),
    supabase.from("curriculum_sources").select("id,title,publisher,url,accessed_on,document_sha256,rights_status,verification_status").order("id").limit(500),
    supabase.from("curriculum_registry_chapters").select("id,edition_id,title,sequence_no,review_status,objective_notes").order("sequence_no").limit(1000),
    supabase.from("curriculum_registry_citations").select("chapter_id,source_id,locator").order("chapter_id").limit(2000),
  ]);
  if (results.some((result) => result.error)) {
    // Never forward database messages, schema details or provider information to visitors.
    console.warn("[curriculum-registry] category=read_unavailable");
    return empty("unavailable");
  }
  // Truncation must not accidentally imply a complete source corpus.
  if (results.some((result, index) => result.data?.length >= [200, 500, 1000, 2000][index])) {
    console.warn("[curriculum-registry] category=catalog_limit");
    return empty("unavailable");
  }
  return { state: "ready", editions: results[0].data ?? [], sources: results[1].data ?? [],
    chapters: results[2].data ?? [], citations: results[3].data ?? [] };
}
