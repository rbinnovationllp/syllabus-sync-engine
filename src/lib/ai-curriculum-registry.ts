export const AI_CURRICULUM_VERSION = "2026-27-draft-1";
export const AI_CURRICULUM_GRADES = ["3", "4", "5", "6", "7", "8", "9", "10", "11", "12"] as const;
export type AiCurriculumGrade = (typeof AI_CURRICULUM_GRADES)[number];

export type AiCurriculumChapter = {
  number: number;
  title: string;
  summary: string;
  theoryPeriods: number;
  practicalPeriods: number;
  assessment: string;
};

export type AiClassCurriculum = {
  grade: AiCurriculumGrade;
  courseTitle: string;
  introduction: string;
  prerequisites: string;
  yearEndOutcome: string;
  reviewStatus: "draft_pending_academic_approval";
  referenceStatus: "supplementary_syllabus_synk_draft";
  chapters: readonly AiCurriculumChapter[];
};

const chapter = (number: number, title: string, summary: string, practical = 1): AiCurriculumChapter => ({
  number,
  title,
  summary,
  theoryPeriods: 4,
  practicalPeriods: practical,
  assessment: "Teacher observation, age-appropriate activity evidence and a short learning check.",
});

/**
 * The class-by-class course structure approved for review. It is deliberately
 * marked draft: publication/adoption needs the academic approval workflow.
 */
export const aiClassCurricula: readonly AiClassCurriculum[] = [
  {
    grade: "3", courseTitle: "AI Adventures", prerequisites: "Everyday sequencing and sorting.",
    introduction: "A gentle introduction to smart tools, instructions, data and safe choices.",
    yearEndOutcome: "Recognise AI, organise simple non-personal data and explain why people check technology.",
    reviewStatus: "draft_pending_academic_approval", referenceStatus: "supplementary_syllabus_synk_draft",
    chapters: [
      chapter(1,"Smart Helpers","Everyday AI and the difference between a tool and a person."),
      chapter(2,"Clear Steps","Algorithms and precise instructions through unplugged activities."),
      chapter(3,"Inputs and Outputs","Trace what goes into a system and what comes out."),
      chapter(4,"Data Detectives","Sort safe classroom data and notice patterns."),
      chapter(5,"Learning from Examples","Use labelled cards to explore training and testing."),
      chapter(6,"Safe AI Ideas","Design a helpful AI idea with a human check.",2),
    ],
  },
  {
    grade: "4", courseTitle: "AI Detectives", prerequisites: "Class 3 sequencing, data categories and safety rules.",
    introduction: "Explore AI examples, perception and careful checking.",
    yearEndOutcome: "Test examples and explain basic image, sound, language and generative AI with a human check.",
    reviewStatus: "draft_pending_academic_approval", referenceStatus: "supplementary_syllabus_synk_draft",
    chapters: [
      chapter(1,"Patterns at Work","Patterns, categories and examples that help systems respond."),
      chapter(2,"Seeing and Hearing AI","Image and sound recognition, including ambiguity."),
      chapter(3,"Language and Suggestions","Translation, chat and recommendation examples."),
      chapter(4,"Making with Generative AI","Teacher-supervised prompts and useful context."),
      chapter(5,"Check Before You Trust","Why fluent AI output can still be wrong."),
      chapter(6,"Kind and Fair Design","Privacy, inclusion and a paper prototype.",2),
    ],
  },
  {
    grade: "5", courseTitle: "AI Explorers", prerequisites: "Class 4 examples, testing and verification.",
    introduction: "Build early understanding of model behaviour, prompts and responsible creation.",
    yearEndOutcome: "Compare rules with learning from examples and complete a supervised AI mini-project.",
    reviewStatus: "draft_pending_academic_approval", referenceStatus: "supplementary_syllabus_synk_draft",
    chapters: [
      chapter(1,"Train and Test","Examples, simple classifiers and unseen tests."),
      chapter(2,"Smart Tools in Everyday Life","Sensors, automation and human decisions."),
      chapter(3,"Better Prompts","Clear instructions and revisions for generative AI."),
      chapter(4,"Privacy and Fairness","Safe sharing, inclusion and checking AI-made media."),
      chapter(5,"AI in Our Languages and Communities","Relevant local and multilingual applications."),
      chapter(6,"Mini AI Project","Scope, test and reflect on a helpful idea.",3),
    ],
  },
  {
    grade: "6", courseTitle: "Understanding AI Systems", prerequisites: "Class 5 patterns, safety and classifier concepts.",
    introduction: "Learn how AI systems use data, models and feedback.",
    yearEndOutcome: "Describe an AI system and investigate data, testing, perception and recommendations.",
    reviewStatus: "draft_pending_academic_approval", referenceStatus: "supplementary_syllabus_synk_draft",
    chapters: [
      chapter(1,"What Makes an AI System","Input, data, model or rules, output and feedback."),
      chapter(2,"Computational Thinking","Decomposition, patterns, abstraction and algorithms."),
      chapter(3,"Collecting Good Data","Data sources, quality and representation."),
      chapter(4,"Training, Testing and Errors","Features, labels, evaluation and improvement."),
      chapter(5,"Vision, Language and Recommendations","Perception and natural-language applications."),
      chapter(6,"Responsible AI Basics","Privacy, bias and human responsibility.",2),
    ],
  },
  {
    grade: "7", courseTitle: "Applying and Evaluating AI", prerequisites: "Class 6 data, testing and basic conditions.",
    introduction: "Evaluate AI evidence, model decisions and community applications.",
    yearEndOutcome: "Evaluate generated claims and automated decisions, then propose a safe community idea.",
    reviewStatus: "draft_pending_academic_approval", referenceStatus: "supplementary_syllabus_synk_draft",
    chapters: [
      chapter(1,"Data We Can Trust","Samples, charts, outliers and data quality."),
      chapter(2,"Models and Decisions","Classification, prediction and error trade-offs."),
      chapter(3,"Language and Media AI","Text, image and media representations."),
      chapter(4,"Generative AI and Verification","Prompt structure, source checks and limits."),
      chapter(5,"Fairness, Safety and Society","Bias, privacy, misinformation and oversight."),
      chapter(6,"AI for Communities","Scoping a local need and stakeholder feedback."),
      chapter(7,"Design a Safe Solution","Prototype, test and explain safeguards.",3),
    ],
  },
  {
    grade: "8", courseTitle: "Building and Questioning AI Systems", prerequisites: "Class 7 inquiry, errors and user needs.",
    introduction: "Design, test and document a small responsible AI system.",
    yearEndOutcome: "Scope, build, test and document a small responsible AI project.",
    reviewStatus: "draft_pending_academic_approval", referenceStatus: "supplementary_syllabus_synk_draft",
    chapters: [
      chapter(1,"LLMs, Tokens and Prompts","Conceptual language-model behaviour and clear prompting."),
      chapter(2,"Similarity and Meaning","Semantic similarity and meaningful retrieval."),
      chapter(3,"Agents and Workflows","Bounded automation with human approval."),
      chapter(4,"Robotics, Edge and Cloud","Sensors, control, connectivity and privacy."),
      chapter(5,"Python for AI","Variables, lists, conditions and introductory data experiments.",2),
      chapter(6,"Design an AI System","Users, data, method, output and safeguards."),
      chapter(7,"Test, Improve and Document","Error logs, evaluation and iteration."),
      chapter(8,"Responsible AI Capstone","A teacher-supervised project with a risk review.",3),
    ],
  },
  {
    grade: "9", courseTitle: "Applied AI Foundations", prerequisites: "Class 8 project cycle and an algebra/statistics bridge.",
    introduction: "Apply data and introductory machine learning to a supervised investigation.",
    yearEndOutcome: "Use Python and data methods to complete a supervised ML investigation with error analysis.",
    reviewStatus: "draft_pending_academic_approval", referenceStatus: "supplementary_syllabus_synk_draft",
    chapters: [
      chapter(1,"Human-Centred AI Projects","Problem framing, users, goals and consequences."),
      chapter(2,"Data, Consent and Preparation","Lawful data collection, cleaning and splits."),
      chapter(3,"Python Data Investigation","Data structures, tables and visualisation.",2),
      chapter(4,"Classification, Regression and Clustering","Core learning tasks and appropriate use."),
      chapter(5,"Evaluation and Error Trade-offs","Metrics, false positives and false negatives."),
      chapter(6,"Neural, Vision and Language AI","Conceptual neural systems and applied domains."),
      chapter(7,"Secure and Fair AI","Privacy, bias, prompt-injection awareness and governance."),
      chapter(8,"Applied ML Investigation","A supervised end-to-end investigation.",3),
    ],
  },
  {
    grade: "10", courseTitle: "Building and Evaluating AI Solutions", prerequisites: "Class 9 data investigation and basic Python.",
    introduction: "Evaluate models and build accountable AI solutions under teacher supervision.",
    yearEndOutcome: "Evaluate ML systems and build a documented responsible AI solution.",
    reviewStatus: "draft_pending_academic_approval", referenceStatus: "supplementary_syllabus_synk_draft",
    chapters: [
      chapter(1,"Choosing and Evaluating Models","Baselines, model selection and metrics."),
      chapter(2,"Generative AI and LLMs","Tokens, context and limitations."),
      chapter(3,"Embeddings, Search and RAG","Ground answers in approved documents."),
      chapter(4,"Reliable Prompts and Context","Constraints, examples, structure and verification."),
      chapter(5,"Agents and Controlled Tools","Goals, tools, approval points and stopping rules."),
      chapter(6,"APIs, Architecture and Deployment","Supervised integrations with no exposed secrets."),
      chapter(7,"AI for People and Planet","Fairness, accessibility, sustainability and oversight."),
      chapter(8,"AI in Local and Global Domains","Case studies in useful applications."),
      chapter(9,"Careers and Innovation","Evidence-led pathways and responsible entrepreneurship."),
      chapter(10,"Responsible AI Capstone","Build, test and defend a supervised solution.",3),
    ],
  },
  {
    grade: "11", courseTitle: "Rigorous AI Foundations", prerequisites: "Class 10 evaluation plus algebra, statistics and Python bridge.",
    introduction: "Develop sound data, ML and experimentation foundations.",
    yearEndOutcome: "Compare ML methods and engineer reproducible data/model experiments.",
    reviewStatus: "draft_pending_academic_approval", referenceStatus: "supplementary_syllabus_synk_draft",
    chapters: [
      chapter(1,"Problem, Data and Statistics","Problem formulation, provenance and statistical foundations."),
      chapter(2,"Classical ML Methods","Supervised, unsupervised and reinforcement-learning concepts."),
      chapter(3,"Tuning and Error Analysis","Generalisation, baselines, metrics and error review."),
      chapter(4,"Neural Networks and Deep Learning","Layers, representation learning and limitations."),
      chapter(5,"Language, Vision and Speech","Applied domains and responsible deployment."),
      chapter(6,"Python Engineering","Reproducible notebooks and data/model workflows.",2),
      chapter(7,"Architecture and Deployment","Frontend, backend, model, data and safety boundaries."),
      chapter(8,"Explainability and Responsible Design","Documentation, privacy, fairness and security."),
      chapter(9,"AI in Context","Applied domains, inclusion and local constraints."),
      chapter(10,"Reproducible Research Project","Hypothesis, baseline, evidence and reflection.",3),
    ],
  },
  {
    grade: "12", courseTitle: "Modern Intelligent Systems", prerequisites: "Class 11 methods/evaluation or an approved bridge.",
    introduction: "Build and defend a bounded intelligent system with evidence and human oversight.",
    yearEndOutcome: "Design, evaluate and defend a safe, reproducible AI system/capstone.",
    reviewStatus: "draft_pending_academic_approval", referenceStatus: "supplementary_syllabus_synk_draft",
    chapters: [
      chapter(1,"Transformers and LLMs","Attention, pre-training, inference and boundaries."),
      chapter(2,"Embeddings and Vector Search","Semantic representations, search and retrieval."),
      chapter(3,"Grounded RAG","Approved documents, retrieval and factuality checks."),
      chapter(4,"Multimodal and Structured AI","Text, image, audio and reliable structured output."),
      chapter(5,"Safe Agents and Tool Calling","Permitted tools, human review and bounded actions."),
      chapter(6,"API Security and Cost Control","Secrets, least privilege, quotas and rate limits."),
      chapter(7,"MLOps and LLMOps","Versioning, monitoring, evaluation and regression testing."),
      chapter(8,"Governance, Privacy and Security","Model/system cards, risk and defensive security."),
      chapter(9,"Inclusive AI and Applied Domains","Accessibility, language, public interest and impact."),
      chapter(10,"Research and Product Prototyping","Evidence, users, risk review and iteration."),
      chapter(11,"Capstone Build and Evaluation","Baseline, testing, error analysis and documentation.",3),
      chapter(12,"Capstone Defence","Demonstration, report, reflection and viva.",2),
    ],
  },
];

export function curriculumForGrade(grade: string) {
  return aiClassCurricula.find((course) => course.grade === grade);
}

export function curriculumRequiredPeriods(course: AiClassCurriculum) {
  return course.chapters.reduce((total, item) => total + item.theoryPeriods + item.practicalPeriods, 0);
}
