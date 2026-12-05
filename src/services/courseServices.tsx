import type { Course, Concept } from "../types/course";
const API = "http://localhost:3000";
async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API}${path}`, { ...options, headers: { "Content-Type": "application/json", ...options?.headers } });
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
  if (response.status === 204) return undefined as T;
  return response.json() as Promise<T>;
}
export const getCourses = () => request<Course[]>("/courses");
export const createCourse = (course: Course) => request<Course>("/courses", { method: "POST", body: JSON.stringify(course) });
export const updateCourse = (course: Course) => request<Course>(`/courses/${course.id}`, { method: "PUT", body: JSON.stringify(course) });
export const deleteCourse = (id: string) => request<void>(`/courses/${id}`, { method: "DELETE" });
export const getConcepts = () => request<Concept[]>("/concepts");
