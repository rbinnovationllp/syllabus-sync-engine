-- Phase 1: additive, metadata-only registry. No existing curriculum/billing rows changed.
-- Review writes are intentionally unavailable to browser roles.
begin;

create table public.curriculum_sources (
  id text primary key,
  title text not null,
  publisher text not null,
  url text not null check (url ~ '^https://'),
  accessed_on date not null,
  document_sha256 text check (document_sha256 ~ '^[a-f0-9]{64}$'),
  rights_status text not null default 'metadata_only' check (rights_status in ('metadata_only','licensed','original')),
  verification_status text not null default 'catalogued' check (verification_status in ('catalogued','verified')),
  check (verification_status <> 'verified' or document_sha256 is not null)
);

create table public.curriculum_editions (
  id text primary key,
  track text not null check (track in ('board_aligned','supplementary')),
  board text not null,
  academic_year text not null check (academic_year ~ '^[0-9]{4}-[0-9]{2}$'),
  grade integer not null check (grade between 1 and 12),
  revision integer not null check (revision > 0),
  title text not null,
  review_status text not null default 'needs_review' check (review_status in ('needs_review','approved','withdrawn')),
  applicability_status text not null default 'unverified' check (applicability_status in ('unverified','confirmed','conflict')),
  review_notes text not null default '',
  approved_by uuid references auth.users(id),
  approved_at timestamptz,
  unique (track, board, academic_year, grade, revision),
  check (review_status <> 'approved' or
    (approved_by is not null and approved_at is not null and applicability_status = 'confirmed'))
);

create table public.curriculum_registry_chapters (
  id text primary key,
  edition_id text not null references public.curriculum_editions(id),
  title text not null,
  sequence_no integer not null check (sequence_no > 0),
  review_status text not null default 'needs_review' check (review_status in ('needs_review','approved')),
  objective_notes text not null default '',
  approved_by uuid references auth.users(id),
  approved_at timestamptz,
  unique (edition_id, sequence_no),
  check (review_status <> 'approved' or (approved_by is not null and approved_at is not null))
);

create table public.curriculum_registry_citations (
  chapter_id text not null references public.curriculum_registry_chapters(id),
  source_id text not null references public.curriculum_sources(id),
  locator text not null check (length(trim(locator)) > 0),
  primary key (chapter_id, source_id)
);

alter table public.curriculum_sources enable row level security;
alter table public.curriculum_editions enable row level security;
alter table public.curriculum_registry_chapters enable row level security;
alter table public.curriculum_registry_citations enable row level security;

-- Global, non-personal catalog metadata; every reader must belong to a school.
create policy curriculum_sources_school_read on public.curriculum_sources for select to authenticated
  using (exists (select 1 from public.org_members m where m.user_id = auth.uid()));
create policy curriculum_editions_school_read on public.curriculum_editions for select to authenticated
  using (exists (select 1 from public.org_members m where m.user_id = auth.uid()));
create policy curriculum_registry_chapters_school_read on public.curriculum_registry_chapters for select to authenticated
  using (exists (select 1 from public.org_members m where m.user_id = auth.uid()));
create policy curriculum_registry_citations_school_read on public.curriculum_registry_citations for select to authenticated
  using (exists (select 1 from public.org_members m where m.user_id = auth.uid()));

revoke all on public.curriculum_sources, public.curriculum_editions,
  public.curriculum_registry_chapters, public.curriculum_registry_citations from anon, authenticated;
grant select on public.curriculum_sources, public.curriculum_editions,
  public.curriculum_registry_chapters, public.curriculum_registry_citations to authenticated;
grant all on public.curriculum_sources, public.curriculum_editions,
  public.curriculum_registry_chapters, public.curriculum_registry_citations to service_role;

insert into public.curriculum_sources (id,title,publisher,url,accessed_on) values
('cbse-ctai-2026-catalog','CT and AI resource catalog','CBSE','https://cbseacademic.nic.in/ct-ai.html','2026-10-21'),
('cbse-ctai-2026-circular15','Acad-15/2026','CBSE','https://cbseacademic.nic.in/web_material/Circulars/2026/15_Circular_2026.pdf','2026-10-21'),
('cbse-ctai-2026-circular18','Acad-18/2026','CBSE','https://cbseacademic.nic.in/web_material/Circulars/2026/18_Circular_2026.pdf','2026-10-21'),
('cbse-ctai-2026-g6-student','Class 6 CT and AI student handbook','CBSE','https://cbseacademic.nic.in/web_material/CurriculumMain27/CTAI_Pri6SH_2026-27.pdf','2026-10-21'),
('cbse-ctai-2026-g6-teacher','Class 6 CT and AI teacher handbook','CBSE','https://cbseacademic.nic.in/web_material/CurriculumMain27/CTAI_Pri6TH_2026-27.pdf','2026-10-21');

insert into public.curriculum_editions (id,track,board,academic_year,grade,revision,title,review_notes)
select 'cbse-ctai-2026-27-g' || grade || '-r1', 'board_aligned', 'CBSE', '2026-27', grade, 1,
  'CBSE CT and AI · Class ' || grade,
  case when grade = 6 then 'Pilot chapter metadata only. Academic mapping, document fingerprints and content usage rights require review.'
  else 'Mapping backlog: verify paired handbooks, chapter locators, learning objectives and usage rights with the curriculum lead.' end
from generate_series(3,8) as grade;

insert into public.curriculum_editions (id,track,board,academic_year,grade,revision,title,applicability_status,review_notes)
values ('cbse-ctai-2026-27-g9-r1','board_aligned','CBSE','2026-27',9,1,'CBSE Class 9 applicability review','conflict',
  'Acad-18/2026 transition guidance and the published 2026-27 AI 417 syllabus require academic clarification. No chapter mapping is approved.');

insert into public.curriculum_registry_chapters (id,edition_id,title,sequence_no,objective_notes)
values ('cbse-ctai-2026-g6-patterns','cbse-ctai-2026-27-g6-r1','Patterns in Mathematics',1,
  'Proposed mapping task: identify chapter-specific reasoning objectives and teacher facilitation evidence. Objectives and teaching periods have not been approved.');

insert into public.curriculum_registry_citations (chapter_id,source_id,locator) values
('cbse-ctai-2026-g6-patterns','cbse-ctai-2026-g6-student','Contents: printed page 4; chapter begins printed page 11.'),
('cbse-ctai-2026-g6-patterns','cbse-ctai-2026-g6-teacher','Contents: printed page 4; chapter begins printed page 11.'),
('cbse-ctai-2026-g6-patterns','cbse-ctai-2026-circular15','Launch scope; review applicability before school adoption.'),
('cbse-ctai-2026-g6-patterns','cbse-ctai-2026-circular18','Companion-resource guidance; review alongside current school requirements.');

commit;
