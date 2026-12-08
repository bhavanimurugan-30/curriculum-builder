
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Course, Chapter, Section, Concept } from "../types/course";

interface CourseState {
  courses: Course[];
  concepts: Concept[];
  loading: boolean;
}

const initialState: CourseState = {
  courses: [],
  concepts: [],
  loading: true,
};

const courseSlice = createSlice({
  name: "course",
  initialState,
  reducers: {
    setCourses: (state, action: PayloadAction<Course[]>) => {
      state.courses = action.payload;
    },

    setConcepts: (state, action: PayloadAction<Concept[]>) => {
      state.concepts = action.payload;
    },

    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },

    addCourse: (state, action: PayloadAction<Course>) => {
      state.courses.push(action.payload);
    },

    updateCourseState: (state, action: PayloadAction<Course>) => {
      const index = state.courses.findIndex(
        course => course.id === action.payload.id
      );

      if (index !== -1) {
        state.courses[index] = action.payload;
      }
    },

    deleteCourse: (state, action: PayloadAction<string>) => {
      state.courses = state.courses.filter(
        course => course.id !== action.payload
      );
    },

    addChapter: (
      state,
      action: PayloadAction<{ courseId: string; chapter: Chapter }>
    ) => {
      const course = state.courses.find(
        c => c.id === action.payload.courseId
      );

      if (course) {
        course.chapters.push(action.payload.chapter);
      }
    },

    deleteChapter: (
      state,
      action: PayloadAction<{ courseId: string; chapterId: string }>
    ) => {
      const course = state.courses.find(
        c => c.id === action.payload.courseId
      );

      if (course) {
        course.chapters = course.chapters.filter(
          ch => ch.id !== action.payload.chapterId
        );
      }
    },

    addSection: (
      state,
      action: PayloadAction<{
        courseId: string;
        chapterId: string;
        section: Section;
      }>
    ) => {
      const course = state.courses.find(
        c => c.id === action.payload.courseId
      );

      const chapter = course?.chapters.find(
        ch => ch.id === action.payload.chapterId
      );

      if (chapter) {
        chapter.sections.push(action.payload.section);
      }
    },

    deleteSection: (
      state,
      action: PayloadAction<{
        courseId: string;
        chapterId: string;
        sectionId: string;
      }>
    ) => {
      const course = state.courses.find(
        c => c.id === action.payload.courseId
      );

      const chapter = course?.chapters.find(
        ch => ch.id === action.payload.chapterId
      );

      if (chapter) {
        chapter.sections = chapter.sections.filter(
          section => section.id !== action.payload.sectionId
        );
      }
    },

    attachConcept: (
      state,
      action: PayloadAction<{
        courseId: string;
        chapterId: string;
        sectionId: string;
        conceptId: string;
      }>
    ) => {
      const { courseId, chapterId, sectionId, conceptId } =
        action.payload;

      const course = state.courses.find(c => c.id === courseId);
      const chapter = course?.chapters.find(ch => ch.id === chapterId);
      const section = chapter?.sections.find(s => s.id === sectionId);

      if (section && !section.conceptIds.includes(conceptId)) {
        section.conceptIds.push(conceptId);
      }
    },

    removeConcept: (
      state,
      action: PayloadAction<{
        courseId: string;
        chapterId: string;
        sectionId: string;
        conceptId: string;
      }>
    ) => {
      const { courseId, chapterId, sectionId, conceptId } =
        action.payload;

      const course = state.courses.find(c => c.id === courseId);
      const chapter = course?.chapters.find(ch => ch.id === chapterId);
      const section = chapter?.sections.find(s => s.id === sectionId);

      if (section) {
        section.conceptIds = section.conceptIds.filter(
          id => id !== conceptId
        );
      }
    },
  },
});

export const {
  setCourses,
  setConcepts,
  setLoading,
  addCourse,
  updateCourseState,
  deleteCourse,
  addChapter,
  deleteChapter,
  addSection,
  deleteSection,
  attachConcept,
  removeConcept,
} = courseSlice.actions;

export default courseSlice.reducer;
