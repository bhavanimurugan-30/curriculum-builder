
import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import {
  getCourses,
  createCourse,
  updateCourse,
  deleteCourse,
} from "../services/courseServices";

import type { Course } from "../types/course";

// Query keys
export const courseKeys = {
  all: ["courses"] as const,
};

// GET all courses
export const useCourses = () => {
  return useQuery({
    queryKey: courseKeys.all,
    queryFn: getCourses,
  });
};

// CREATE course
export const useCreateCourse = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (course: Course) => createCourse(course),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: courseKeys.all,
      });
    },
  });
};

// UPDATE course
export const useUpdateCourse = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (course: Course) => updateCourse(course),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: courseKeys.all,
      });
    },
  });
};

// DELETE course
export const useDeleteCourse = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteCourse(id),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: courseKeys.all,
      });
    },
  });
};
