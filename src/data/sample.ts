import type { Course, Concept,Chapter,Section } from "../types/course";

export const sampleCourse: Course[] = [
    {
    id: "course-1",
    title: "Respiration",
    description: "Understand respiration and energy production in living organisms.",
    difficultyLevel: "Beginner",
    competency: "Understand respiratory processes and energy production.",
    chapters: [
      {
        id: "chapter-1",
        name: "Introduction to Respiration",
        description: "Learn the fundamentals of respiration.",
        sections: [
          {
            id: "section-1",
            name: "Meaning and Importance of Respiration",
            description: "Understand respiration and its importance.",
            duration: 1,
            conceptIds: ["concept-1", "concept-2"],
          },
        ],
      },
    ],
  },
];

export const sampleConcepts: Concept[] = [
  {
    id: "concept-1",
    title: "Cellular Energy",
    description: "Understand the energy requirements of living cells.",
  },
  {
    id: "concept-2",
    title: "ATP",
    description: "Learn about ATP as the energy currency of the cell.",
  },
];