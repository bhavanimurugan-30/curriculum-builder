  
import type { Course, Chapter, Section, Concept } from "../types/course";

export interface CourseState {
  courses: Course[];
  concepts: Concept[];
}

export type CourseAction =
  | { type: "SET_COURSES"; payload: Course[] }
  | { type: "SET_CONCEPTS"; payload: Concept[] }
  | { type: "ADD_COURSE"; payload: Course }
  | { type: "UPDATE_COURSE"; payload: Course }
  | { type: "DELETE_COURSE"; payload: string }
  | { type: "ADD_CHAPTER"; payload: { courseId: string; chapter: Chapter } }
  | { type: "DELETE_CHAPTER"; payload: { courseId: string; chapterId: string } }
  | { type: "ADD_SECTION"; payload: { courseId: string; chapterId: string; section: Section } }
  | { type: "DELETE_SECTION"; payload: { courseId: string; chapterId: string; sectionId: string } }
  | { type: "ATTACH_CONCEPT"; payload: { courseId: string; chapterId: string; sectionId: string; conceptId: string } }
  | { type: "REMOVE_CONCEPT"; payload: { courseId: string; chapterId: string; sectionId: string; conceptId: string } };

function courseReducer(
  state: CourseState,
  action: CourseAction
): CourseState {
  switch (action.type) {
    case "SET_COURSES":
      return { ...state, courses: action.payload };

    case "SET_CONCEPTS":
      return { ...state, concepts: action.payload };

    case "ADD_COURSE":
      return {
        ...state,
        courses: [...state.courses, action.payload],
      };

    case "UPDATE_COURSE":
      return {
        ...state,
        courses: state.courses.map((course) =>
          course.id === action.payload.id ? action.payload : course
        ),
      };

    case "DELETE_COURSE":
      return {
        ...state,
        courses: state.courses.filter(
          (course) => course.id !== action.payload
        ),
      };

    case "ADD_CHAPTER":
      return {
        ...state,
        courses: state.courses.map((course) =>
          course.id === action.payload.courseId
            ? { ...course, chapters: [...course.chapters, action.payload.chapter] }
            : course
        ),
      };

    case "DELETE_CHAPTER":
      return {
        ...state,
        courses: state.courses.map((course) =>
          course.id === action.payload.courseId
            ? {
                ...course,
                chapters: course.chapters.filter(
                  (chapter) => chapter.id !== action.payload.chapterId
                ),
              }
            : course
        ),
      };

    case "ADD_SECTION":
      return {
        ...state,
        courses: state.courses.map((course) =>
          course.id === action.payload.courseId
            ? {
                ...course,
                chapters: course.chapters.map((chapter) =>
                  chapter.id === action.payload.chapterId
                    ? { ...chapter, sections: [...chapter.sections, action.payload.section] }
                    : chapter
                ),
              }
            : course
        ),
      };

    case "DELETE_SECTION":
      return {
        ...state,
        courses: state.courses.map((course) =>
          course.id === action.payload.courseId
            ? {
                ...course,
                chapters: course.chapters.map((chapter) =>
                  chapter.id === action.payload.chapterId
                    ? {
                        ...chapter,
                        sections: chapter.sections.filter(
                          (section) => section.id !== action.payload.sectionId
                        ),
                      }
                    : chapter
                ),
              }
            : course
        ),
      };

    case "ATTACH_CONCEPT":
    case "REMOVE_CONCEPT":
      return {
        ...state,
        courses: state.courses.map((course) =>
          course.id === action.payload.courseId
            ? {
                ...course,
                chapters: course.chapters.map((chapter) =>
                  chapter.id === action.payload.chapterId
                    ? {
                        ...chapter,
                        sections: chapter.sections.map((section) => {
                          if (section.id !== action.payload.sectionId) {
                            return section;
                          }

                          const conceptIds =
                            action.type === "ATTACH_CONCEPT"
                              ? section.conceptIds.includes(action.payload.conceptId)
                                ? section.conceptIds
                                : [...section.conceptIds, action.payload.conceptId]
                              : section.conceptIds.filter(
                                  (id) => id !== action.payload.conceptId
                                );

                          return { ...section, conceptIds };
                        }),
                      }
                    : chapter
                ),
              }
            : course
        ),
      };

    default:
      return state;
  }
}

export default courseReducer;
