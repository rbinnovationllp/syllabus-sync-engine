# Claude Skill discovery and readiness

Date: 21 October 2026. Scope: recognition, documentation and integration planning only. No runtime, database, Skill or production changes in this phase.

## Result

**Discovered: yes. Structure: valid for inspection; runtime readiness requires implementation and review.**

Location: `C:\Users\HP\Syllabus-Synk\.claude\skills\syllabus-synk-ai-curriculum\SKILL.md`.
All 17 package files were read completely: entrypoint, README, seven reference files, seven templates and one evaluation-scenario file. YAML front matter contains the expected name and a nonempty description. Every explicit local reference in SKILL.md resolves. No additional configuration, executable script, runtime manifest or automated test runner was found. These are missing runtime capabilities, not evidence of missing files promised by the package.

The package is currently within the pre-existing untracked `.claude/` directory. Local existence is not evidence that GitHub or the VPS has it. No upload, commit or deployment was performed. The existing Phase 1 source-registry changes also predate this documentation phase and were preserved.

## Capability coverage

| Responsibility | Package evidence | Limit |
|---|---|---|
| Annual Classes I–XII planning | SKILL.md, class competency reference, annual template | Proposed progression; not twelve approved annual curricula |
| CBSE alignment | `references/cbse-2026-27.md` | Source index/checklist, not full handbook extraction |
| International frameworks | `references/international-frameworks.md` | UNESCO descriptions; other listed frameworks explicitly need research |
| AI Future Force | Competency reference and separate-track rules | Supplementary, not government-prescribed |
| Chapters / student books | `templates/student-chapter.md` | Outline, not renderer or approved book |
| Teacher guides / lessons | Pedagogy reference and teacher-guide template | Useful educational requirements; no automatic classroom approval |
| Demonstrations / activities | Pedagogy, competencies, tool-safety reference | Tool terms and age/India availability require current verification |
| Assessments / projects | Assessment template and competency evidence | No executable grading engine or validated item bank |
| Emerging tools | Tool-evaluation template, research-quality policy | No browsing or monitoring capability by itself |
| Revisions / versioning | Update policy and change-proposal template | No persistence, diff or approval enforcement |
| Newsletters | Newsletter template and update policy | Draft only; no distribution or scheduled job |
| Multilingual / inclusive learning | Language/accommodation inputs, no-device pathways, Hindi evaluation scenario | No reviewed translations or accessibility certification |

## Compatibility observations

The new Skill is the intended educational reference for future development. It must coexist with `server-skills/skills/ai-teaching-planner/`, which currently supplies detailed grade-band teaching instructions to Premium generation. The new package supplies broader curriculum/research/update rules; the old package supplies a more detailed runtime lesson format. Neither should be silently substituted for the other.

Template track names `BOARD`/`FUTURE_FORCE` need an explicit adapter to the local registry's `board_aligned`/`supplementary` identifiers. Markdown approval fields are not authorization. The runtime annual schema currently requires two periods/week while the new Skill expects actual school capacity. Existing latest-plan lookup is not a human-reviewed curriculum selector.

The CBSE reference notes published IX/ XI syllabi and warns about applicability, but does not explicitly resolve the Acad-18/2026 versus Class IX syllabus conflict found in the earlier audit. Future integration must retain that unresolved flag. No package content was edited to imply resolution. The package's proposed progression and earlier planning report are distinct drafts; an educator must reconcile them, not overwrite either automatically.

## Missing requirements before runtime use

An approved package release/hash manifest; deployment packaging; task-specific file allowlist; structured schemas and adapters; source rights/fingerprints/applicability decisions; model availability check; human review and version-pinning workflow; deterministic calendar context; privacy-safe prompts; automated evaluations with expected outcomes; rollout and rollback evidence. A real hosted Skill ID has not been verified. `skill_synthetic` must not be treated as one.

## Inspection versus execution

`tests/curriculum-evaluations.md` defines ten manual scenarios. They were read, not executed against Claude, and do not establish model quality. Structural verification and file-integrity checks were performed without provider calls. The complete file/hash inventory follows for reproducibility.

| File | SHA-256 |
|---|---|
| `README.md` | `906dc3b87825a2d1e2e432f6c8cbed6ec21cc19489895224f98bdd740b514df5` |
| `references/ai-tool-safety.md` | `761a4a917edaf16f7428503129ba5caf577485934aaf3b98f4f2d8a1f4aaae77` |
| `references/cbse-2026-27.md` | `911b98e270ca6c1143edf5436a854da82103e51b9280049daaf8ba219d69358e` |
| `references/class-1-to-12-competencies.md` | `9c6a1afa5407a751d48073361073c7064d5db24cd21b1c15a5913f894863fdf4` |
| `references/curriculum-update-policy.md` | `f900b41e44b070d9a895d898c7be39720e869589340dbd1178bcb82b0e8e46d5` |
| `references/international-frameworks.md` | `d2f8d9097a6c86f87eb5ce52dd97f5481160524624bc4f60db4540263a990bfd` |
| `references/research-quality-policy.md` | `d3762053a9b3952fcdcb51b6c675ee3b67c9bf97da73145ebbcbbf1f6dba390c` |
| `references/teacher-pedagogy.md` | `8bfc49b4720d979e5f946f3994c57350e5bc7ae2f80c3f57d6ef6e359be02b4e` |
| `SKILL.md` | `544ac0e2b252b39ea64fae64f2c8a2c8fe0cc4f1e8bb2d660c8eea1b64be8b55` |
| `templates/annual-curriculum.md` | `7640ba6390a44605a3dda856c2fdd41ea81c801ba664187c18fa85b35990998f` |
| `templates/assessment.md` | `c43620655837b1ddaee46564de61b5c41816c576f2d6960c055e979aad03319a` |
| `templates/change-proposal.md` | `d8f7d40bd53ebc23c8a7219b5de72e1a98e11368410aa2f0f583e975e637f59a` |
| `templates/newsletter.md` | `c0f37c86f01c6b19143331bd563870e1e98c01331a657dc93dd7dccc85bc1b4f` |
| `templates/student-chapter.md` | `8fc6fb81eddb65fc72b0fa1d4e5ee1707420ce708cb31b9cc8464ffef5a52fd6` |
| `templates/teacher-guide.md` | `2e63bdd377ae43511168127cecd6e82d5349242eda2c909b66871a994002baaf` |
| `templates/tool-evaluation.md` | `3c71f45bb304aa273254e0de0b4896f8da31742727547caab0e7c203eb5c6f2c` |
| `tests/curriculum-evaluations.md` | `072a7d6300bb523eecb946c9a8e8f890d666482778dc14cbf797f6709c6e4f4d` |

## Validation addendum — 22 October 2026

The canonical `syllabus-synk-ai-curriculum` package is present at the location above, with all 17 expected files (entrypoint, README, seven references, seven templates and one scenario file). Its front matter and every path referenced from `SKILL.md` resolve.

No package named `ai-testing-planner` was found in this repository or in `C:\Users\HP\.codex\skills`. The separately located `server-skills/skills/ai-teaching-planner` package is educational planning content, not software-testing/QA guidance; it cannot satisfy the requested testing-skill role. If an `ai-testing-planner` package exists elsewhere, its path is required before it can be inspected or routed.

The working tree also contains prior, uncommitted runtime changes that replaced the compatibility folder's entrypoint with the canonical curriculum skill and changed its server loader. They are not part of this documentation-only validation and were neither deployed, reverted nor approved by this report. This corrects the earlier pre-replacement compatibility description.
