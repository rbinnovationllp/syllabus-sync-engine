export type AiEbookCatalogueEntry = {
  classNumber: number;
  title: string;
  description: string;
  coverImageUrl?: string;
  kindleUrl?: string;
  directPurchaseUrl?: string;
};

/**
 * Public e-book catalogue. Add only confirmed marketplace and RBIL purchase URLs.
 * Undefined URLs intentionally render as a non-clickable coming-soon state.
 */
export const aiEbookCatalogue: readonly AiEbookCatalogueEntry[] = [
  {
    classNumber: 3,
    title: "Class 3 AI E-Book",
    description: "AI ideas, patterns and safe classroom activities for Class 3 learners.",
  },
  {
    classNumber: 4,
    title: "Class 4 AI E-Book",
    description: "Practical AI exploration, examples and guided classroom projects for Class 4.",
  },
  {
    classNumber: 5,
    title: "Class 5 AI E-Book",
    description: "Data, smart tools and responsible AI activities for Class 5 learners.",
  },
  {
    classNumber: 6,
    title: "Class 6 AI E-Book",
    description: "Foundations of AI systems, data and classroom investigations for Class 6.",
  },
  {
    classNumber: 7,
    title: "Class 7 AI E-Book",
    description: "Evidence, AI model behaviour and responsible projects for Class 7 learners.",
  },
  {
    classNumber: 8,
    title: "Class 8 AI E-Book",
    description: "AI systems, evaluation and guided project work for Class 8 learners.",
  },
  {
    classNumber: 9,
    title: "Class 9 AI E-Book",
    description: "Applied AI, data and supervised machine-learning investigations for Class 9.",
  },
  {
    classNumber: 10,
    title: "Class 10 AI E-Book",
    description: "Models, metrics and accountable AI projects for Class 10 learners.",
  },
  {
    classNumber: 11,
    title: "Class 11 AI E-Book",
    description: "Data, models and responsible AI research for Class 11 learners.",
  },
  {
    classNumber: 12,
    title: "Class 12 AI E-Book",
    description: "Intelligent systems, evaluation and capstone projects for Class 12 learners.",
  },
];
