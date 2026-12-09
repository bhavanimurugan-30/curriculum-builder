
import { createAsyncThunk } from "@reduxjs/toolkit";

import { getCourses, getConcepts } from "../services/courseServices";

import type { Course, Concept } from "../types/course";
interface InitialData {
  courses: Course[] | null;
  concepts: Concept[] | null;
  errors: string[];
}

export const loadInitialData = createAsyncThunk<InitialData>(
  "course/loadInitialData",
  async () => {
    const [coursesResult, conceptsResult] = await Promise.allSettled([
      getCourses(),
      getConcepts(),
    ]);

    const courses =
      coursesResult.status === "fulfilled"
        ? coursesResult.value
        : null;

    const concepts =
      conceptsResult.status === "fulfilled"
        ? conceptsResult.value
        : null;

    const errors: string[] = [];

    if (coursesResult.status === "rejected") {
      errors.push("Failed to load courses");
    }

    if (conceptsResult.status === "rejected") {
      errors.push("Failed to load concepts");
    }

    return {
      courses,
      concepts,
      errors,
    };
  }
);
