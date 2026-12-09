
import { useState } from "react";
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
  NativeSelect,
  Stack,
  Text,
} from "@chakra-ui/react";

import type { Course, Chapter, Section } from "../types/course";
import { updateCourse } from "../services/courseServices";
import CourseSummary from "../components/courses/CourseSummary";

import { useAppDispatch, useAppSelector } from "../store/hooks";
import { updateCourseState } from "../store/courseslice";

type DeleteTarget =
  | { type: "chapter"; chapterId: string }
  | { type: "section"; chapterId: string; sectionId: string }
  | null;

function CourseBuilder() {
  const dispatch = useAppDispatch();

  const courses = useAppSelector((state) => state.course.courses);

  const [selectedId, setSelectedId] = useState("");
  const [chapterName, setChapterName] = useState("");
  const [sectionName, setSectionName] = useState("");
  const [sectionChapterId, setSectionChapterId] = useState("");

  const [chapterError, setChapterError] = useState(false);
  const [sectionError, setSectionError] = useState(false);
  const [showChapterForm, setShowChapterForm] = useState(false);
  const [showSectionForm, setShowSectionForm] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState<DeleteTarget>(null);
  const [saveMessage, setSaveMessage] = useState("");
  const [saveError, setSaveError] = useState(false);

  const course = courses.find((c) => c.id === selectedId);

async function save(updated: Course) {
  try {
    // First save to JSON Server
    await updateCourse(updated);

    // Update Redux only after API success
    dispatch(updateCourseState(updated));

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

  return (
    <Stack gap={6}>
      <Box>
        <Heading size="2xl">Course Builder</Heading>
        <Text color="gray.600" mt={2}>
          Organize courses into chapters and sections.
        </Text>
      </Box>

      {saveMessage && (
        <Alert.Root status={saveError ? "error" : "success"}>
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Description>{saveMessage}</Alert.Description>
          </Alert.Content>
        </Alert.Root>
      )}

      <Card.Root>
        <Card.Body>
          <Field.Root>
            <Field.Label>Select a course</Field.Label>

            <NativeSelect.Root>
              <NativeSelect.Field
                value={selectedId}
                onChange={(e) => setSelectedId(e.target.value)}
              >
                <option value="">Choose a course</option>

                {courses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title}
                  </option>
                ))}
              </NativeSelect.Field>

              <NativeSelect.Indicator />
            </NativeSelect.Root>
          </Field.Root>
        </Card.Body>
      </Card.Root>

      {course ? (
        <Stack gap={5}>
          <Card.Root>
            <Card.Body gap={3}>
              <HStack justify="space-between">
                <Heading size="lg">{course.title}</Heading>

                <Badge colorPalette="blue">
                  {course.difficultyLevel}
                </Badge>
              </HStack>

              <Text color="gray.600">{course.description}</Text>

              <Text fontSize="sm">
                Competency: {course.competency}
              </Text>

              {!showChapterForm ? (
                <Button
                  alignSelf="start"
                  colorPalette="blue"
                  onClick={() => setShowChapterForm(true)}
                >
                  + Add Chapter
                </Button>
              ) : (
                <Stack gap={2}>
                  <Field.Root invalid={chapterError}>
                    <Field.Label>Chapter Name</Field.Label>

                    <Input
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
                    <Button colorPalette="blue" onClick={addChapter}>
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

          <CourseSummary course={course} />

          {course.chapters.map((chapter, index) => (
            <Card.Root key={chapter.id} borderWidth="1px">
              <Card.Header>
                <HStack justify="space-between">
                  <Box>
                    <Card.Title>
                      Chapter {index + 1}: {chapter.name}
                    </Card.Title>

                    <Card.Description>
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
                <HStack justify="space-between">
                  <Text fontWeight="semibold">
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

                {showSectionForm &&
                  sectionChapterId === chapter.id && (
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
                  )}

                {chapter.sections.map((section) => (
                  <HStack
                    key={section.id}
                    p={3}
                    bg="gray.50"
                    borderRadius="md"
                    justify="space-between"
                  >
                    <Box>
                      <Text fontWeight="medium">
                        {section.name}
                      </Text>

                      <Text fontSize="sm" color="gray.600">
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
                  <Text color="gray.500" fontSize="sm">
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
          Select a course to view and manage its curriculum.
        </Text>
      )}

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
              <Dialog.Title>Confirm removal</Dialog.Title>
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

              <Button colorPalette="red" onClick={confirmDelete}>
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
