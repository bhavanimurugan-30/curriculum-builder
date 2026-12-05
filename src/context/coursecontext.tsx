import { createContext, useContext, useEffect, useReducer, useState, type ReactNode } from "react";
import { sampleCourse, sampleConcepts } from "../data/sample";
import { getCourses, getConcepts } from "../services/courseServices";
import courseReducer, { type CourseState, type CourseAction } from "./coursereducer";
interface CourseContextType { state: CourseState; dispatch: React.Dispatch<CourseAction>; loading: boolean; }
const initialState: CourseState = { courses: sampleCourse, concepts: sampleConcepts };
const CourseContext = createContext<CourseContextType | undefined>(undefined);
export function CourseProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(courseReducer, initialState);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let active = true;
    Promise.allSettled([getCourses(), getConcepts()]).then(([coursesResult, conceptsResult]) => {
      if (!active) return;
      if (coursesResult.status === "fulfilled") dispatch({ type: "SET_COURSES", payload: coursesResult.value });
      if (conceptsResult.status === "fulfilled") dispatch({ type: "SET_CONCEPTS", payload: conceptsResult.value });
    }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);
  return <CourseContext.Provider value={{ state, dispatch, loading }}>{children}</CourseContext.Provider>;
}
export function useCourse() { const context = useContext(CourseContext); if (!context) throw new Error("useCourse must be used inside CourseProvider"); return context; }
