
import axios from "axios";

import type { Course, Concept } from "../types/course";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// GET all courses
export const getCourses = async (): Promise<Course[]> => {
  const response = await API.get<Course[]>("/courses");
  return response.data;
};

// CREATE course
export const createCourse = async (
  course: Course
): Promise<Course> => {
  const response = await API.post<Course>("/courses", course);
  return response.data;
};

// UPDATE course
export const updateCourse = async (
  course: Course
): Promise<Course> => {
  const response = await API.put<Course>(
    `/courses/${course.id}`,
    course
  );

  return response.data;
};

// DELETE course
export const deleteCourse = async (id: string): Promise<void> => {
  await API.delete(`/courses/${id}`);
};

// GET all concepts
export const getConcepts = async (): Promise<Concept[]> => {
  const response = await API.get<Concept[]>("/concepts");
  return response.data;
};
