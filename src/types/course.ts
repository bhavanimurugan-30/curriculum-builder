
export interface Course {
  id: string;
  title: string;
  description: string;
  difficultyLevel: "Beginner" | "Intermediate" | "Advanced";
  competency: string;
  chapters: Chapter[];
}

export interface Chapter {
  id: string;
  name: string;
  description: string;
  sections: Section[];
}

export interface Section {
  id: string;
  name: string;
  description: string;
  duration: number;
  conceptIds: string[];
}

export interface Concept {
  id: string;
  title: string;
  description: string;
}


export interface CourseSummary {
  totalChapters: number;
  totalSections: number;
  totalConcepts: number;
  totalDuration: number;
}

export interface DashboardSummary {
  totalCourses: number;
  totalChapters: number;
  totalSections: number;
  totalConcepts: number;
}
