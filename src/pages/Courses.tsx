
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

import { useAppSelector, useAppDispatch } from "../store/hooks";

import { deleteCourseThunk } from "../store/coursethunk";

import type { Course } from "../types/course";

import CourseForm from "../components/courses/CourseForm";
import CourseCard from "../components/courses/CourseCard";

function Courses() {
  const courses = useAppSelector(
    (state) => state.course.courses
  );

  const dispatch = useAppDispatch();

  const [search, setSearch] = useState("");
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [deleting, setDeleting] = useState(false);

  const filtered = courses.filter((course) =>
    course.title.toLowerCase().includes(search.toLowerCase())
  );

  async function confirmDelete() {
    if (!deleteId) return;

    setDeleting(true);
    setErrorMessage("");

    try {
      await dispatch(deleteCourseThunk(deleteId)).unwrap();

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
    } finally {
      setDeleting(false);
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

      <CourseForm
        editingCourse={editingCourse}
        onCancelEdit={() => setEditingCourse(null)}
      />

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

        {filtered.length ? (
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
