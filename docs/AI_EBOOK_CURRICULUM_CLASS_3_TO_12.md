# AI e-book curriculum report for Classes 3 to 12

## Scope and conclusion

This report audits the **local repository only** on 18 November 2026. It does not establish what is deployed at `syllabus-synk.in`; the live curriculum is therefore **unverified**. The active local application can generate annual and lesson plans from four server-side, band-level teaching references. Those references are supplementary teaching guidance, not an approved, versioned class-by-class syllabus or a CBSE textbook.

The requested e-books should not be published as curriculum-aligned or CBSE-aligned yet. A complete grade map, source review, rights clearance, and independent academic approval are still required. The chapter structures below are editorial recommendations for review; they do not change application data or curriculum content.

## Executive summary

| Class | Local curriculum source actually used | Verification status | Proposed e-book chapters |
| --- | --- | --- | ---: |
| 3 | `server-skills/skills/ai-teaching-planner/references/classes-3-5.md:1-64` | Runtime supplementary band guidance; class emphasis present, no approved unit map | 6 |
| 4 | `server-skills/skills/ai-teaching-planner/references/classes-3-5.md:1-84` | Runtime supplementary band guidance; class emphasis present, no approved unit map | 6 |
| 5 | `server-skills/skills/ai-teaching-planner/references/classes-3-5.md:1-104` | Runtime supplementary band guidance; class emphasis present, no approved unit map | 6 |
| 6 | `server-skills/skills/ai-teaching-planner/references/classes-6-8.md:1-96`; registry pilot record | Runtime supplementary guidance; one unapproved registry pilot chapter | 6 |
| 7 | `server-skills/skills/ai-teaching-planner/references/classes-6-8.md:1-120` | Runtime supplementary band guidance; registry mapping backlog | 6 |
| 8 | `server-skills/skills/ai-teaching-planner/references/classes-6-8.md:1-150` | Runtime supplementary band guidance; registry mapping backlog | 6 |
| 9 | `server-skills/skills/ai-teaching-planner/references/classes-9-10.md:1-122` | Runtime supplementary band guidance; registry applicability conflict | 6 |
| 10 | `server-skills/skills/ai-teaching-planner/references/classes-9-10.md:1-151` | Runtime supplementary band guidance; no board-map record | 6 |
| 11 | `server-skills/skills/ai-teaching-planner/references/classes-11-12.md:1-179` | Runtime supplementary band guidance; no board-map record | 6 |
| 12 | `server-skills/skills/ai-teaching-planner/references/classes-11-12.md:1-265` | Runtime supplementary band guidance; no board-map record | 6 |

## What the local application serves

### Data and generation path

1. The teacher-facing AI Classes page calls annual and lesson-plan server functions at `src/routes/_authenticated/ai-education-premium.tsx:67,162-184,354-437`.
2. Those functions validate subscription and teacher assignment before calling the generation service at `src/lib/ai-education-premium.functions.ts:447-480`.
3. The generation service loads `loadTeachingPlannerSkill` at `src/lib/ai-education-premium-generation.server.ts:2,40-72,125-128,176-277`.
4. The loader selects one shared source file by grade: 3-5, 6-8, 9-10 or 11-12. It rejects grades below 3 at `src/lib/ai-teaching-planner-skill.server.ts:9-14` and reads the selected reference at `:35-43`.
5. The generated annual plan is a teacher-reviewed draft, not a stored prescribed syllabus. The prompt itself says not to claim board approval at `src/lib/ai-education-premium-generation.server.ts:125-128`.

The separate AI Programme workspace stores setup, readiness, consent, training, classroom delivery evidence and portfolio/assessment evidence. It does **not** hold a grade syllabus: see `src/routes/_authenticated/ai-programme.tsx:22-311`, `src/lib/ai-programme.functions.ts:256-333`, and the evidence tables in `supabase/migrations/20261108000100_ai_classes_launch_workflows.sql:71-105`.

### Registry and tracks

The registry defines Track A as board-aligned and Track B as supplementary at `src/lib/curriculum-registry.ts:2-44`, but it is disabled unless `CURRICULUM_REGISTRY_ENABLED=true` (`src/lib/curriculum-registry.server.ts:9-10`). Its UI explicitly says source cataloguing and mapping approval do not equal academic approval (`src/components/CurriculumSourceRegistry.tsx:23-30,86-87`).

The only seeded content is:

- CBSE metadata and backlog editions for Classes 3-8: `supabase/migrations/20261021000100_curriculum_source_registry.sql:77-89`.
- A **single Class 6 pilot** chapter, `Patterns in Mathematics`, marked as a proposed mapping task with no approved objectives or periods: `:95-103`.
- A Class 9 applicability record marked `conflict`: `:91-93`.

No Class 10, 11 or 12 registry edition, approved chapter sequence, approved teaching hour allocation, or published e-book record exists locally.

## PRD comparison

The supplied `Syllabus_Synk_AI_Classes_PRD.docx` requires a versioned grade curriculum map with objectives, outcomes, topics, activities, hours, tools, assessments, projects and teacher notes for **every class**. It also requires separate board/core and enhanced layers, a curriculum registry, teacher lesson hub, assessment/portfolio, training and safety modules.

The local build partially implements the programme workflow, grade access, evidence and training records. It does **not** yet implement the required complete, approved grade curriculum map or a complete book-publishing lifecycle. The local e-book architecture says the same thing: no complete approved class-book publishing lifecycle exists and its content records/workflow are proposed only (`docs/AI_EBOOK_AND_TEACHER_GUIDE_ARCHITECTURE.md:7-23`).

The repository draft `docs/CLASS_1_TO_12_CURRICULUM_MASTER_PLAN.md:72-271` contains six 8-period units per class, but identifies itself as proposed and includes retired Classes 1-2. It is excluded from the verified syllabus below. Its Class 3-12 entries are used only as a clearly labelled **editorial grouping aid** in the e-book outline.

## Verified class-wise runtime syllabus

The following is the maximum defensible local syllabus. “Prescribed units” and annual hours are **not specified** by the app. The planner's band lists say their sequence is “roughly” ordered; class-specific sections say which topics to emphasise. Each e-book must therefore be treated as a draft until a curriculum reviewer approves a grade map.

| Class | Runtime focus and topic coverage | Learning outcomes / depth actually specified | Hours | Exact evidence |
| --- | --- | --- | --- | --- |
| 3 | Discover AI; AI versus ordinary machines; algorithms; input/output; data; sorting/classification; sensing; examples; safety and responsibility. | Recognise AI; understand instructions, data and patterns; explore/classify/discuss/role-play. | Not specified. | `classes-3-5.md:49-64`; band topics `:7-36`. |
| 4 | Classification; training/testing cards; image, speech and language examples; chatbots; recommendations; generative-AI introduction; checking outputs; human oversight. | Understand common AI applications and use guided no-code activities. | Not specified. | `classes-3-5.md:66-83`; band topics `:12-27`. |
| 5 | Generative AI; clear instructions; mistakes; fairness/privacy; AI-made media; Bharat/language uses; problem scoping; no-code model; teamwork; mini-project. | Create simple AI solutions while applying critical judgement. | Not specified. | `classes-3-5.md:85-103`; band topics `:22-36`; cumulative outcomes `:129-154`. |
| 6 | AI-system components; computational thinking; data quality; train/test; features/labels; classification/prediction; introductory ML; vision/NLP; responsible use. | Move from recognising applications to understanding system components. | Not specified. | `classes-6-8.md:71-95`; band topics `:7-56`. |
| 7 | Data investigations; model errors and evaluation; language/vision; generative AI and verification; agents/workflows; privacy, fairness, deepfakes; problem design. | Use and evaluate simple AI systems. | Not specified. | `classes-6-8.md:97-119`; band topics `:13-56`. |
| 8 | AI project cycle; cleaning and documenting data; evaluation; generative-AI literacy; embeddings/agents optional; Python/no-code projects; capstone. | Build simple AI systems and critically evaluate modern AI. | Not specified. | `classes-6-8.md:121-149`; band topics `:17-56`; cumulative outcomes `:179-214`. |
| 9 | Project cycle; human-centred design; data preparation; classification/regression/clustering; evaluation; Python; applied vision/NLP; generative AI, RAG and prompt/context foundations. | Transition to formal applied AI problem-solving. | Not specified. | `classes-9-10.md:95-121`; band topics `:7-70`. |
| 10 | Model choice and error consequences; neural/deep learning; APIs/architecture/deployment; monitoring; responsible AI; secure applied projects. | Build and evaluate more complete AI systems and their social/technical performance. | Not specified. | `classes-9-10.md:123-150`; band topics `:15-70`. |
| 11 | Mathematics/statistics; data pipelines; ML methods; neural networks; NLP/vision; LLMs/embeddings/RAG; secure APIs; research, fairness and cost. | Develop technically rigorous school-level ML and AI foundations. | Not specified. | `classes-11-12.md:137-178`; band topics `:7-93`. |
| 12 | Experiment design; complete multimodal AI systems; vector search/RAG; constrained agents/tools; deployment, monitoring, governance, entrepreneurship and capstone. | Progress from individual ML models to complete modern AI systems. | Not specified. | `classes-11-12.md:180-265`; band topics `:37-93`; outcomes `:395-440`. |

## Proposed e-book table of contents

**Editorial recommendation, not verified syllabus.** Each six-chapter structure groups the verified runtime topics into a full-year book. A chapter should be planned for approximately one term segment only after the school calendar and approved hours are known. All examples must use original illustrations, synthetic/non-personal data, teacher supervision and a no-device alternative.

### Class 3 — AI Adventures

Source: verified Class 3 emphasis at `classes-3-5.md:49-64`. Proposed grouping: draft master-plan Units 1-6 at `docs/CLASS_1_TO_12_CURRICULUM_MASTER_PLAN.md:78-83`.

| Ch. | Editorial chapter title and runtime coverage | End-of-chapter understanding and depth | Worked example and activity | Assessment and teacher note |
| --- | --- | --- | --- | --- |
| 1 | **Smart Helpers and Ordinary Machines** — AI versus machine; human choices. | Identify a smart helper and explain that people set its purpose; concrete, story level. | Compare a torch and a voice helper; act out “person decides, tool helps.” | Picture-sort and oral “why”; correct “AI thinks like a person.” |
| 2 | **Give Clear Steps** — algorithms, inputs and outputs. | Write and improve a short sequence; no code vocabulary beyond “step”. | Instructions for packing a school bag; paper maze alternative. | Peer follows the steps; explain that an algorithm is not automatically intelligent. |
| 3 | **Data Tells a Story** — observations, categories, simple charts. | Sort child-safe observations and spot a pattern. | Classify leaves by shape; tally chart on paper. | Explain one chart finding; do not collect names or personal details. |
| 4 | **Learning from Examples** — patterns, classification, training examples. | Explain that examples help a system notice patterns; avoid ML mathematics. | Teacher card game: fruits/non-fruits with new test cards. | Test on new cards; address “more examples always means correct.” |
| 5 | **Safe and Fair Technology** — privacy, mistakes, human responsibility. | Name information not to share and explain why a person checks AI. | Story: an assistant gives a wrong weather fact; discussion and paper safety badge. | Choose a safe action; reinforce that confident output can be wrong. |
| 6 | **A Helpful Community Idea** — AI for good and a mini-project. | Describe a small problem, a possible tool and a human check. | Draw a waste-sorting helper storyboard; tactile cut-out option. | Explain the tool’s limit; prevent “AI is needed for every problem.” |

### Class 4 — AI Detectives

Source: verified Class 4 emphasis at `classes-3-5.md:66-83`. Proposed grouping: draft Units 1-6 at `docs/CLASS_1_TO_12_CURRICULUM_MASTER_PLAN.md:97-102`.

| Ch. | Editorial chapter title and runtime coverage | End-of-chapter understanding and depth | Worked example and activity | Assessment and teacher note |
| --- | --- | --- | --- | --- |
| 1 | **Algorithms We Can Test** — precision and repeated instructions. | Distinguish a vague step from a testable step. | Paper-airplane instructions; revise a missed step. | Swap instructions with a partner; teach precision without perfectionism. |
| 2 | **Good and Poor Data** — missing or incorrect entries. | Find errors in a tiny table and explain their effect. | Library-book table with a missing category; paper correction. | Mark three problems; avoid saying data is “bad” because people are bad. |
| 3 | **Practice Cards and Test Cards** — examples, categories, train/test. | Explain why a new card is needed after practice. | Plant/animal card classifier; separate envelopes. | Compare results on new cards; correct “testing means trying again on the same cards.” |
| 4 | **Pictures, Sounds and Words** — image, speech and language AI. | Explain that the same idea can be represented differently and can be ambiguous. | Guess a noisy classroom sound; paper picture-label activity. | Identify ambiguity; discuss accents respectfully. |
| 5 | **Helpful Suggestions, Careful Checking** — chatbots, recommendations and generated output. | Recognise suggestions and check an important answer. | Compare two book recommendations; teacher-led fact check. | Circle a trusted check source; correct “recommended means best.” |
| 6 | **Improve a Design for Everyone** — inclusion, permissions and prototype testing. | Test a paper design with a user need in mind. | Design a bilingual school-help sign; paper prototype. | Feedback slip; explain that fair design asks who may be left out. |

### Class 5 — AI Explorers

Source: verified Class 5 emphasis at `classes-3-5.md:85-103` and outcomes `:129-154`. Proposed grouping: draft Units 1-6 at `docs/CLASS_1_TO_12_CURRICULUM_MASTER_PLAN.md:116-121`.

| Ch. | Editorial chapter title and runtime coverage | End-of-chapter understanding and depth | Worked example and activity | Assessment and teacher note |
| --- | --- | --- | --- | --- |
| 1 | **Solve a Problem Step by Step** — decomposition and abstraction. | Break a familiar problem into useful parts. | Plan a school-event queue; card sorting. | Annotated flowchart; distinguish simplifying from ignoring people. |
| 2 | **From Data to Patterns** — tables, charts, labels. | Represent a small dataset and justify a label. | Classroom water-use tally using fictional data; paper bar chart. | Explain one pattern; keep data non-personal. |
| 3 | **Rules and Learning from Examples** — rule versus classifier. | Compare a fixed rule with example-based prediction. | Paper “rainy/not rainy” classifier. | Explain a false result; correct “AI is just a list of rules.” |
| 4 | **Sense, Decide, Act** — automation, robots and safety stops. | Describe input, decision, output and a human stop. | Traffic-light role-play; unplugged sensor cards. | Label a feedback diagram; emphasise supervision. |
| 5 | **Ask Clearly, Check Carefully** — generative AI, prompts, mistakes and sources. | Improve a clear instruction and verify an output. | Teacher-approved prompt for a festival poster; paper prompt cards. | Before/after prompt comparison; correct “longer is always better.” |
| 6 | **AI for Bharat, With People in Charge** — language, accessibility, privacy and mini-project. | Propose a safe inclusive helper. | Bilingual bus-information storyboard; no-device poster. | Project reflection; require a human-check and data-safety statement. |

### Class 6 — Understanding AI Systems

Source: verified Class 6 emphasis at `classes-6-8.md:71-95`. Proposed grouping: draft Units 1-6 at `docs/CLASS_1_TO_12_CURRICULUM_MASTER_PLAN.md:135-140`.

| Ch. | Editorial chapter title and runtime coverage | End-of-chapter understanding and depth | Worked example and activity | Assessment and teacher note |
| --- | --- | --- | --- | --- |
| 1 | **What Makes an AI System Work?** — input, data, model/rules, output and feedback. | Diagram a simple AI system and identify components. | Waste-sorting assistant system map; paper cards. | Label components; avoid equating every automated device with AI. |
| 2 | **Data We Can Trust** — collection, labels, quality and charts. | Explain samples, labels and one quality issue. | Synthetic canteen-waste dataset; clean a paper table. | Error log; distinguish data error from a person’s worth. |
| 3 | **Learning, Testing and Improving** — features, train/test, classification/prediction. | Test a simple model idea using unseen examples. | Leaf classifier with feature cards. | Explain one error; correct “training and testing can use identical examples.” |
| 4 | **Code It or Simulate It** — variables, conditions and repeated actions. | Trace a simple condition/loop or paper equivalent. | Classroom-temperature alert pseudocode; flowchart alternative. | Predict output; require explanation before code. |
| 5 | **AI That Treats People Fairly** — privacy, bias, responsibility. | Identify a risk and choose a human safeguard. | Missing-language options in an app; role-play review. | Short scenario response; do not reduce fairness to “being nice.” |
| 6 | **Build, Test and Document** — baseline, test cases and project evidence. | Compare a baseline with an improved idea and record limitations. | Paper classifier test notebook. | Evidence checklist; teach that a demo is not proof of reliability. |

### Class 7 — Applying and Evaluating AI

Source: verified Class 7 emphasis at `classes-6-8.md:97-119`. Proposed grouping: draft Units 1-6 at `docs/CLASS_1_TO_12_CURRICULUM_MASTER_PLAN.md:154-159`.

| Ch. | Editorial chapter title and runtime coverage | End-of-chapter understanding and depth | Worked example and activity | Assessment and teacher note |
| --- | --- | --- | --- | --- |
| 1 | **Efficient Steps and Smart Choices** — search, sorting and algorithms. | Compare two ways of finding or sorting information. | Find a book in a shelf list; card sort. | Explain effort comparison; avoid unnecessary formal complexity analysis. |
| 2 | **Investigate Data Carefully** — samples, outliers and misleading charts. | Identify a weak sample or misleading display. | Synthetic school-water chart with an outlier. | Critique a chart; stress that one graph is not the whole story. |
| 3 | **Classification, Prediction and Errors** — model decisions and trade-offs. | Explain why different errors can matter differently. | Allergy-alert paper system. | False-positive/false-negative scenario; keep medical claims fictional. |
| 4 | **Language, Images and Context** — NLP, vision and representation. | Explain context limits in words and images. | Ambiguous Hindi/English phrase cards. | Context explanation; respect language variation. |
| 5 | **Automation in Society** — sensors, accessibility and sustainability. | Identify benefits, environmental costs and human approval points. | Smart irrigation flowchart; offline team design. | Design review; correct “automated equals unbiased.” |
| 6 | **A Community Problem Study** — requirements, iteration and feedback. | Use stakeholder feedback to improve a proposed solution. | Public-library accessibility helper. | Mini-presentation and reflection; demand evidence before solution choice. |

### Class 8 — Building and Questioning AI Systems

Source: verified Class 8 emphasis at `classes-6-8.md:121-149` and outcomes `:179-214`. Proposed grouping: draft Units 1-6 at `docs/CLASS_1_TO_12_CURRICULUM_MASTER_PLAN.md:173-178`.

| Ch. | Editorial chapter title and runtime coverage | End-of-chapter understanding and depth | Worked example and activity | Assessment and teacher note |
| --- | --- | --- | --- | --- |
| 1 | **The AI Project Cycle** — scope, evidence and success measures. | Set a bounded problem and measurable success criterion. | School lost-and-found helper proposal. | Scope statement; correct “a clever idea is already a project.” |
| 2 | **Prepare Data for a Fair Test** — cleaning, transforms and documentation. | Document a simple cleaning decision. | Synthetic bus-arrival table; paper data-cleaning task. | Data diary; protect privacy and provenance. |
| 3 | **Measure What Happened** — evaluation, confusion counts and leakage. | Explain an error count and recognise leaked training information. | Animal-image card test with accidental answer clue. | Error table; correct “100% training accuracy proves success.” |
| 4 | **Generative AI: Useful, Not a Source of Truth** — prediction, verification and attribution. | Verify a generated claim and credit meaningful help. | Teacher-provided paragraph with one invented fact. | Source-check task; explain hallucination without anthropomorphism. |
| 5 | **Control and Safety** — robotics, feedback loops and shutdown. | Design a safe failure response. | Paper delivery robot with stop signal. | Safety diagram; reinforce a human override. |
| 6 | **Responsible Deployment** — risk register, accessibility and oversight. | Identify risks before releasing a project. | Local-language information prototype risk review. | Risk-register rubric; correct “if it works, it is ready to deploy.” |

### Class 9 — Applied AI Foundations

Source: verified Class 9 emphasis at `classes-9-10.md:95-121`. Proposed grouping: draft Units 1-6 at `docs/CLASS_1_TO_12_CURRICULUM_MASTER_PLAN.md:192-197`.

| Ch. | Editorial chapter title and runtime coverage | End-of-chapter understanding and depth | Worked example and activity | Assessment and teacher note |
| --- | --- | --- | --- | --- |
| 1 | **Python for Investigation** — variables, functions and data handling. | Trace/write a small data task with explanation. | Synthetic rainfall-data summary; notebook or pseudocode fallback. | Explain code output; do not assess copied code as understanding. |
| 2 | **Statistics and Uncertainty** — distributions, sampling and probability. | Interpret variation and state uncertainty. | Sample litter-count dataset. | Short analysis; correct correlation-versus-causation overclaim. |
| 3 | **Supervised Learning** — features, baselines and data splits. | Set up a fair baseline and held-out test. | Public/synthetic plant dataset. | Experiment plan; distinguish feature from label. |
| 4 | **AI for Language and Vision** — representations and limits. | Explain a practical application and its failure case. | Local-language text classifier mock-up. | Case analysis; include consent and accessibility. |
| 5 | **Generative AI and Security** — verification, privacy and prompt injection awareness. | Recognise unsafe instructions and protect sensitive information. | Classroom research assistant with a malicious instruction card. | Safe-response checklist; keep security instruction defensive. |
| 6 | **AI for Social Good** — requirements, lawful data and evaluation. | Plan and evaluate a small responsible project. | Environmental-data classifier. | Project proposal/viva; require a non-AI alternative comparison. |

### Class 10 — Building and Evaluating AI Solutions

Source: verified Class 10 emphasis at `classes-9-10.md:123-150`. Proposed grouping: draft Units 1-6 at `docs/CLASS_1_TO_12_CURRICULUM_MASTER_PLAN.md:211-216`.

| Ch. | Editorial chapter title and runtime coverage | End-of-chapter understanding and depth | Worked example and activity | Assessment and teacher note |
| --- | --- | --- | --- | --- |
| 1 | **Reliable Data Pipelines** — validation, missing values and provenance. | Document a reproducible data-preparation workflow. | Synthetic air-quality data pipeline. | Pipeline diagram; correct “cleaned means unbiased.” |
| 2 | **Choose a Model Carefully** — metrics, imbalance and error cost. | Select and justify a metric for a context. | Flood-alert classifier with rare-event cards. | Metric rationale; correct “accuracy is always enough.” |
| 3 | **Language and Vision in Practice** — features and practical limits. | Evaluate an NLP/vision example against real constraints. | Bus-accessibility image-label task using licensed images. | Limitation report; avoid using student faces. |
| 4 | **Automation With Human Approval** — interfaces, failure handling and APIs. | Identify where a workflow must pause for a person. | Scholarship-information workflow diagram. | Human-checkpoint design; no real credentials or consequential actions. |
| 5 | **Fairness and Accountability** — subgroup error, permissions and audit trail. | Explain an accountability record and one fairness check. | Fictional multilingual service test results. | Audit-log exercise; distinguish privacy, bias and security. |
| 6 | **Capstone Investigation** — proposal, experiment and communication. | Conduct and present a bounded evidence-based project. | Public-transport accessibility dashboard. | Viva and experiment log; grade limitations as well as results. |

### Class 11 — Rigorous AI Foundations

Source: verified Class 11 emphasis at `classes-11-12.md:137-178`. Proposed grouping: draft Units 1-6 at `docs/CLASS_1_TO_12_CURRICULUM_MASTER_PLAN.md:230-235`.

| Ch. | Editorial chapter title and runtime coverage | End-of-chapter understanding and depth | Worked example and activity | Assessment and teacher note |
| --- | --- | --- | --- | --- |
| 1 | **Math for AI Reasoning** — vectors, probability and optimisation intuition. | Use school-level mathematical intuition to explain a model choice. | Similarity of two synthetic text descriptions. | Explain a graph/vector sketch; avoid disconnected formula memorisation. |
| 2 | **Reliable Data Science** — pipelines, leakage and reproducibility. | Reproduce a small analysis and identify leakage. | Versioned synthetic crop dataset. | Reproduction checklist; teach that a notebook must state data origin. |
| 3 | **Machine Learning Methods** — linear/tree models and evaluation. | Compare two model families using a stated metric. | Student-safe energy-use dataset. | Model comparison; explain baseline before complexity. |
| 4 | **Neural Networks Without Magic** — representation, training and overfitting. | Explain a neural-network result conceptually and test its limit. | Hand-drawn image-classification exercise. | Failure analysis; correct “neural network means it understands.” |
| 5 | **Language Models and Retrieval** — embeddings, grounded answers and evaluation. | Explain why retrieval can help but cannot guarantee truth. | Teacher-approved school-policy question set. | Groundedness check; cite sources and avoid sensitive documents. |
| 6 | **Research and Responsibility** — evidence, bias, cost and accessibility. | Appraise a source and document project trade-offs. | Compare a cloud and low-resource solution. | Structured review; include cost and accessibility rather than ethics-only at the end. |

### Class 12 — Modern Intelligent Systems

Source: verified Class 12 emphasis at `classes-11-12.md:180-265` and outcomes `:395-440`. Proposed grouping: draft Units 1-6 at `docs/CLASS_1_TO_12_CURRICULUM_MASTER_PLAN.md:249-254`.

| Ch. | Editorial chapter title and runtime coverage | End-of-chapter understanding and depth | Worked example and activity | Assessment and teacher note |
| --- | --- | --- | --- | --- |
| 1 | **Design Experiments That Can Be Trusted** — hypotheses, uncertainty and reproducibility. | Plan a comparison that another learner could repeat. | Compare two synthetic recommendation approaches. | Method critique; correct “one impressive demo proves the claim.” |
| 2 | **Modern AI Systems** — multimodal concepts and limitations. | Draw a system boundary and explain a multimodal failure mode. | Text-plus-image lost-property assistant. | Architecture explanation; distinguish model capability from reliable product behaviour. |
| 3 | **Safe Agents and Tools** — permissions, confirmation and bounded actions. | Design least-privilege tool use with a human approval point. | School-event information agent mock workflow. | Permission review; prohibit real-world autonomous actions. |
| 4 | **Deployment and Monitoring** — testing, latency, budgets and feedback. | Propose safe release checks and monitor one risk. | Low-bandwidth local-language help tool. | Deployment checklist; include cost and service failure. |
| 5 | **Governance, Careers and Impact** — documentation, human impact and pathways. | Explain accountability, career roles and an impact trade-off. | Compare small/on-device and cloud model choices. | Position paper; avoid presenting one technology as universally superior. |
| 6 | **Senior Capstone** — question, evidence, evaluation and public communication. | Defend a supervised, reproducible, responsible solution. | Community-benefit prototype using public/synthetic data. | Capstone viva and risk review; score limitations, consent, security and evidence. |

## Cross-grade progression

- Classes 3-5 move from recognising AI and patterns to guided creation and critical checking.
- Classes 6-8 move from AI-system components and data to evaluation, project design and responsible deployment.
- Classes 9-10 move from data/Python and ML foundations to metrics, systems, automation and accountable capstones.
- Classes 11-12 move from rigorous ML/data foundations to grounded systems, constrained agents, deployment and research-quality capstones.

Repeated ideas intentionally deepen: Class 3 classification is a physical sorting activity; Class 6 adds features and new-example testing; Class 9 adds data splits and baselines; Class 10 adds metric/error-cost selection; Class 11 compares models; Class 12 evaluates an entire system and its deployment risks.

## Decisions required before writing

1. **Curriculum authority:** appoint the named curriculum governance owner and independent reviewer required by the PRD. Approve a versioned grade map before any e-book is marketed as aligned.
2. **Track decision per book:** define which chapters are verified Track A board mapping and which are Track B Syllabus Synk supplementary content. Today, no complete approved Track A map exists.
3. **Hours and sequence:** set the number of annual teaching periods, school-calendar model and whether every proposed chapter is one unit, several lessons or a term. The local app accepts calendar context but supplies no prescribed hours.
4. **Class 6 pilot:** resolve source fingerprints, objectives, rights and academic sign-off; the seeded `Patterns in Mathematics` record is not teachable content.
5. **Classes 3-5, 7-8 and 9:** clear the registry backlog and Class 9 applicability conflict. Create and review Class 10-12 registry editions.
6. **Language and access:** approve English/Hindi terminology, original illustration style, low-connectivity print alternatives, accessibility review and translation workflow.
7. **Publishing governance:** implement/approve the proposed e-book lifecycle, reviewer separation, content rights and student/guardian access model before publishing downloads.
8. **Editorial choices:** chapter names, the six-chapter grouping, examples and activities above are editorial recommendations. They are not application-prescribed units and must not silently become production curriculum.

## Referenced frameworks and verification status

The repository cites CBSE Circular Acad-15/2026, Acad-18/2026, the CT & AI hub, Class IX subject 417, Class XI subject 843, UNESCO frameworks and AI4K12 in `.claude/skills/syllabus-synk-ai-curriculum/references/cbse-2026-27.md:5-31`. The PRD also cites NEP 2020, NCF SE 2023, OECD Learning Compass and ISTE Standards.

These are source references, not proof of complete alignment. The local skill explicitly says the Grade III-VIII framework should not be treated as a mandatory standalone subject, that IX/XII need separate verification, and that exact chapter mapping requires the original handbooks/PDFs (`cbse-2026-27.md:20-32`). Before publication, verify every source edition, date, chapter locator, permitted use, outcome mapping and claimed alignment.

## Recommended next step

Approve one Class 3 pilot scope first: its six editorial chapter groupings, English reading level, original activity/illustration rules and review team. Write one sample student chapter plus its separate teacher-guide chapter, run academic/language/rights review, then use the approved content model for Classes 4-12.
