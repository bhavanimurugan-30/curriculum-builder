
import type { Course, Concept } from "../types/course";

const API_URL = "http://localhost:3001";

export async function getCourses(): Promise<Course[]> {
  const response = await fetch(`${API_URL}/courses`);

  if (!response.ok) {
    throw new Error("Failed to fetch courses");
  }

  return response.json();
}

export async function getConcepts(): Promise<Concept[]> {
  const response = await fetch(`${API_URL}/concepts`);

  if (!response.ok) {
    throw new Error("Failed to fetch concepts");
  }

  return response.json();
}

export async function createCourse(course: Course): Promise<Course> {
  const response = await fetch(`${API_URL}/courses`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(course),
  });

  if (!response.ok) {
    throw new Error("Failed to create course");
  }

  return response.json();
}

export async function updateCourse(course: Course): Promise<Course> {
  const response = await fetch(`${API_URL}/courses/${course.id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(course),
  });

  if (!response.ok) {
    throw new Error("Failed to update course");
  }

  return response.json();
}

export async function deleteCourse(courseId: string): Promise<void> {
  const response = await fetch(`${API_URL}/courses/${courseId}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete course");
  }
}
