
import { useState } from "react";

import {
  Alert,
  Button,
  Dialog,
  Heading,
  Input,
  SimpleGrid,
  Stack,
  Text,
  HStack,
} from "@chakra-ui/react";

import {
  useCourses,
  useDeleteCourse,
} from "../queries/courseQueries";

import type { Course } from "../types/course";

import CourseForm from "../components/courses/CourseForm";
import CourseCard from "../components/courses/CourseCard";

function Courses() {
  // Fetch courses using React Query
  const {
    data: courses = [],
    isLoading,
    isError,
    error,
  } = useCourses();

  // Delete course using React Query
  const deleteMutation = useDeleteCourse();

  const [search, setSearch] = useState("");
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);

  const deleting = deleteMutation.isPending;

  // Search filtering
  const filtered = courses.filter((course) =>
    course.title.toLowerCase().includes(search.toLowerCase())
  );

  // Confirm delete
  async function confirmDelete() {
    if (!deleteId) return;

    setErrorMessage("");

    try {
      await deleteMutation.mutateAsync(deleteId);

      if (editingCourse?.id === deleteId) {
        setEditingCourse(null);
      }

      setDeleteId(null);
    } catch (error) {
      console.error("Delete course error:", error);

      setErrorMessage(
        "Could not delete course. Please check the backend."
      );

      setDeleteId(null);
    }
  }

  return (
    <Stack gap={7}>
      <Stack gap={1}>
        <Heading size="2xl">Courses</Heading>

        <Text color="gray.600">
          Create, browse and manage your course curriculum.
        </Text>
      </Stack>

      {/* Error message */}
      {errorMessage && (
        <Alert.Root status="error">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Description>
              {errorMessage}
            </Alert.Description>
          </Alert.Content>
        </Alert.Root>
      )}

      {/* Fetch error */}
      {isError && (
        <Alert.Root status="error">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Description>
              Could not load courses:{" "}
              {error instanceof Error
                ? error.message
                : "Something went wrong"}
            </Alert.Description>
          </Alert.Content>
        </Alert.Root>
      )}

      {/* Create and Edit Form */}
      <CourseForm
        editingCourse={editingCourse}
        onCancelEdit={() => setEditingCourse(null)}
      />

      {/* Courses List */}
      <Stack gap={4}>
        <HStack justify="space-between" wrap="wrap">
          <Heading size="lg">
            All Courses ({filtered.length})
          </Heading>

          <Input
            maxW="280px"
            placeholder="Search courses..."
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
          />
        </HStack>

        {isLoading ? (
          <Text color="gray.500">
            Loading courses...
          </Text>
        ) : isError ? (
          <Text color="gray.500">
            Courses could not be loaded.
          </Text>
        ) : filtered.length ? (
          <SimpleGrid columns={1} gap={3}>
            {filtered.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                onEdit={(selectedCourse: Course) => {
                  setEditingCourse(selectedCourse);
                  setErrorMessage("");

                  window.scrollTo({
                    top: 0,
                    behavior: "smooth",
                  });
                }}
                onDelete={(id) => {
                  setDeleteId(id);
                  setErrorMessage("");
                }}
              />
            ))}
          </SimpleGrid>
        ) : (
          <Text color="gray.500">
            No matching courses found.
          </Text>
        )}
      </Stack>

      {/* Delete Confirmation Dialog */}
      <Dialog.Root
        open={deleteId !== null}
        onOpenChange={(e) => {
          if (!e.open && !deleting) {
            setDeleteId(null);
          }
        }}
        role="alertdialog"
      >
        <Dialog.Backdrop />

        <Dialog.Positioner>
          <Dialog.Content>
            <Dialog.Header>
              <Dialog.Title>
                Delete Course?
              </Dialog.Title>
            </Dialog.Header>

            <Dialog.Body>
              Are you sure you want to delete this course?
              This action cannot be undone.
            </Dialog.Body>

            <Dialog.Footer>
              <Button
                variant="outline"
                disabled={deleting}
                onClick={() => setDeleteId(null)}
              >
                Cancel
              </Button>

              <Button
                colorPalette="red"
                loading={deleting}
                disabled={deleting}
                onClick={confirmDelete}
              >
                Delete
              </Button>
            </Dialog.Footer>
          </Dialog.Content>
        </Dialog.Positioner>
      </Dialog.Root>
    </Stack>
  );
}

export default Courses;
