
import { useState } from "react";
import { useParams } from "react-router-dom";

import {
  Alert,
  Badge,
  Box,
  Button,
  Card,
  Dialog,
  Field,
  Heading,
  HStack,
  Input,
  Stack,
  Text,
} from "@chakra-ui/react";

import type { Course, Chapter, Section } from "../types/course";
import CourseSummary from "../components/courses/CourseSummary";

import { useCourses, useUpdateCourse } from "../queries/courseQueries";

type DeleteTarget =
  | { type: "chapter"; chapterId: string }
  | { type: "section"; chapterId: string; sectionId: string }
  | null;

function CourseBuilder() {
  const { courseId } = useParams<{ courseId: string }>();

  // React Query: Fetch courses
  const {
    data: courses = [],
    isLoading,
    isError,
  } = useCourses();

  // React Query: Update course
  const updateCourseMutation = useUpdateCourse();

  const [chapterName, setChapterName] = useState("");
  const [sectionName, setSectionName] = useState("");
  const [sectionChapterId, setSectionChapterId] = useState("");

  const [chapterError, setChapterError] = useState(false);
  const [sectionError, setSectionError] = useState(false);

  const [showChapterForm, setShowChapterForm] = useState(false);
  const [showSectionForm, setShowSectionForm] = useState(false);

  const [deleteTarget, setDeleteTarget] =
    useState<DeleteTarget>(null);

  const [saveMessage, setSaveMessage] = useState("");
  const [saveError, setSaveError] = useState(false);

  const course = courses.find((c) => c.id === courseId);

  // Save updated course using React Query Mutation
  async function save(updated: Course) {
    try {
      await updateCourseMutation.mutateAsync(updated);

      setSaveError(false);
      setSaveMessage("Changes saved successfully.");
    } catch (error) {
      console.error("Course save error:", error);

      setSaveError(true);
      setSaveMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong while saving."
      );
    }
  }

  // Add a new chapter
  async function addChapter() {
    if (!course) return;

    if (!chapterName.trim()) {
      setChapterError(true);
      return;
    }

    const chapter: Chapter = {
      id: crypto.randomUUID(),
      name: chapterName.trim(),
      description: "",
      sections: [],
    };

    await save({
      ...course,
      chapters: [...course.chapters, chapter],
    });

    setChapterName("");
    setChapterError(false);
    setShowChapterForm(false);
  }

  // Add a new section
  async function addSection() {
    if (!course) return;

    if (!sectionName.trim()) {
      setSectionError(true);
      return;
    }

    const section: Section = {
      id: crypto.randomUUID(),
      name: sectionName.trim(),
      description: "",
      duration: 1,
      conceptIds: [],
    };

    await save({
      ...course,
      chapters: course.chapters.map((chapter) =>
        chapter.id === sectionChapterId
          ? {
              ...chapter,
              sections: [...chapter.sections, section],
            }
          : chapter
      ),
    });

    setSectionName("");
    setSectionError(false);
    setShowSectionForm(false);
  }

  // Delete chapter or section
  async function confirmDelete() {
    if (!course || !deleteTarget) return;

    let updated: Course;

    if (deleteTarget.type === "chapter") {
      updated = {
        ...course,
        chapters: course.chapters.filter(
          (chapter) => chapter.id !== deleteTarget.chapterId
        ),
      };
    } else {
      updated = {
        ...course,
        chapters: course.chapters.map((chapter) =>
          chapter.id === deleteTarget.chapterId
            ? {
                ...chapter,
                sections: chapter.sections.filter(
                  (section) => section.id !== deleteTarget.sectionId
                ),
              }
            : chapter
        ),
      };
    }

    setDeleteTarget(null);
    await save(updated);
  }

  if (isLoading) {
    return <Text color="gray.500">Loading course...</Text>;
  }

  if (isError) {
    return <Text color="red.500">Failed to load courses.</Text>;
  }

  return (
    <Stack gap={6}>
      {/* Page Header */}
      <Box>
        <Heading size="2xl" color="#353044">
          Course Builder
        </Heading>

        <Text color="gray.600" mt={2}>
          Organize courses into chapters and sections.
        </Text>
      </Box>

      {/* Save Message */}
      {saveMessage && (
        <Alert.Root status={saveError ? "error" : "success"}>
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Description>
              {saveMessage}
            </Alert.Description>
          </Alert.Content>
        </Alert.Root>
      )}

      {course ? (
        <Stack gap={5}>
          {/* Selected Course Details */}
          <Card.Root
            bg="#E8F7F2"
            border="1px solid"
            borderColor="#CDEADF"
            borderRadius="xl"
            boxShadow="sm"
          >
            <Card.Body gap={3}>
              <HStack justify="space-between">
                <Heading size="lg" color="#28765B">
                  {course.title}
                </Heading>

                <Badge colorPalette="teal">
                  {course.difficultyLevel}
                </Badge>
              </HStack>

              <Text color="gray.600">
                {course.description}
              </Text>

              <Text fontSize="sm" color="#527C6C">
                Competency: {course.competency}
              </Text>

              {!showChapterForm ? (
                <Button
                  alignSelf="start"
                  colorPalette="teal"
                  onClick={() => setShowChapterForm(true)}
                >
                  + Add Chapter
                </Button>
              ) : (
                <Stack gap={2}>
                  <Field.Root invalid={chapterError}>
                    <Field.Label>Chapter Name</Field.Label>

                    <Input
                      bg="white"
                      placeholder="Enter chapter name"
                      value={chapterName}
                      onChange={(e) => {
                        setChapterName(e.target.value);
                        setChapterError(false);
                      }}
                    />

                    {chapterError && (
                      <Field.ErrorText>
                        Chapter name is required.
                      </Field.ErrorText>
                    )}
                  </Field.Root>

                  <HStack>
                    <Button
                      colorPalette="teal"
                      onClick={addChapter}
                      loading={updateCourseMutation.isPending}
                    >
                      Add Chapter
                    </Button>

                    <Button
                      variant="outline"
                      onClick={() => {
                        setShowChapterForm(false);
                        setChapterName("");
                        setChapterError(false);
                      }}
                    >
                      Cancel
                    </Button>
                  </HStack>
                </Stack>
              )}
            </Card.Body>
          </Card.Root>

          {/* Course Summary */}
          <CourseSummary course={course} />

          {/* Chapters and Sections */}
          {course.chapters.map((chapter, index) => (
            <Card.Root
              key={chapter.id}
              bg="#FCEDEF"
              border="1px solid"
              borderColor="#F2D9DF"
              borderRadius="xl"
              boxShadow="sm"
            >
              <Card.Header
                borderBottom="1px solid"
                borderColor="#F2D9DF"
              >
                <HStack justify="space-between">
                  <Box>
                    <Card.Title color="#8F5365">
                      Chapter {index + 1}: {chapter.name}
                    </Card.Title>

                    <Card.Description color="#A47783">
                      {chapter.description || "No description added"}
                    </Card.Description>
                  </Box>

                  <Button
                    size="sm"
                    colorPalette="red"
                    variant="outline"
                    onClick={() =>
                      setDeleteTarget({
                        type: "chapter",
                        chapterId: chapter.id,
                      })
                    }
                  >
                    Remove
                  </Button>
                </HStack>
              </Card.Header>

              <Card.Body gap={3}>
                {/* Section Header */}
                <HStack justify="space-between">
                  <Text fontWeight="semibold" color="#8F5365">
                    Sections ({chapter.sections.length})
                  </Text>

                  <Button
                    size="sm"
                    colorPalette="blue"
                    variant="outline"
                    onClick={() => {
                      setSectionChapterId(chapter.id);
                      setSectionName("");
                      setSectionError(false);
                      setShowSectionForm(true);
                    }}
                  >
                    + Add Section
                  </Button>
                </HStack>

                {/* Add Section Form */}
                {showSectionForm &&
                  sectionChapterId === chapter.id && (
                    <Box
                      bg="white"
                      p={4}
                      borderRadius="lg"
                      border="1px solid"
                      borderColor="#D6E4F5"
                    >
                      <Stack gap={2}>
                        <Field.Root invalid={sectionError}>
                          <Field.Label>Section Name</Field.Label>

                          <Input
                            placeholder="Enter section name"
                            value={sectionName}
                            onChange={(e) => {
                              setSectionName(e.target.value);
                              setSectionError(false);
                            }}
                          />

                          {sectionError && (
                            <Field.ErrorText>
                              Section name is required.
                            </Field.ErrorText>
                          )}
                        </Field.Root>

                        <HStack>
                          <Button
                            colorPalette="blue"
                            onClick={addSection}
                            loading={updateCourseMutation.isPending}
                          >
                            Add Section
                          </Button>

                          <Button
                            variant="outline"
                            onClick={() => {
                              setShowSectionForm(false);
                              setSectionName("");
                              setSectionError(false);
                            }}
                          >
                            Cancel
                          </Button>
                        </HStack>
                      </Stack>
                    </Box>
                  )}

                {/* Display Sections */}
                {chapter.sections.map((section) => (
                  <HStack
                    key={section.id}
                    p={4}
                    bg="#EAF2FC"
                    border="1px solid"
                    borderColor="#D6E4F5"
                    borderRadius="lg"
                    justify="space-between"
                  >
                    <Box>
                      <Text fontWeight="semibold" color="#416A9E">
                        {section.name}
                      </Text>

                      <Text fontSize="sm" color="#526F99">
                        {section.duration} hour(s) ·{" "}
                        {section.conceptIds.length} concepts
                      </Text>
                    </Box>

                    <Button
                      size="xs"
                      colorPalette="red"
                      variant="ghost"
                      onClick={() =>
                        setDeleteTarget({
                          type: "section",
                          chapterId: chapter.id,
                          sectionId: section.id,
                        })
                      }
                    >
                      Remove
                    </Button>
                  </HStack>
                ))}

                {!chapter.sections.length && (
                  <Text color="#A47783" fontSize="sm">
                    No sections yet.
                  </Text>
                )}
              </Card.Body>
            </Card.Root>
          ))}

          {!course.chapters.length && (
            <Text color="gray.500">
              No chapters yet. Add your first chapter.
            </Text>
          )}
        </Stack>
      ) : (
        <Text color="gray.500">
          Course not found. Please go back to Courses and try again.
        </Text>
      )}

      {/* Delete Confirmation Dialog */}
      <Dialog.Root
        open={deleteTarget !== null}
        onOpenChange={(e) => {
          if (!e.open) setDeleteTarget(null);
        }}
        role="alertdialog"
      >
        <Dialog.Backdrop />

        <Dialog.Positioner>
          <Dialog.Content>
            <Dialog.Header>
              <Dialog.Title>
                Confirm removal
              </Dialog.Title>
            </Dialog.Header>

            <Dialog.Body>
              {deleteTarget?.type === "chapter"
                ? "Remove this chapter and all its sections?"
                : "Remove this section?"}
            </Dialog.Body>

            <Dialog.Footer>
              <Button
                variant="outline"
                onClick={() => setDeleteTarget(null)}
              >
                Cancel
              </Button>

              <Button
                colorPalette="red"
                onClick={confirmDelete}
                loading={updateCourseMutation.isPending}
              >
                Remove
              </Button>
            </Dialog.Footer>
          </Dialog.Content>
        </Dialog.Positioner>
      </Dialog.Root>
    </Stack>
  );
}

export default CourseBuilder;
