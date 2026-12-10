
import { useEffect, useState, type FormEvent } from "react";

import {
  Button,
  Card,
  Field,
  Input,
  NativeSelect,
  Stack,
  Text,
  Textarea,
  HStack,
  Box,
  Heading,
  SimpleGrid,
} from "@chakra-ui/react";

import {
  createCourse,
  updateCourse,
} from "../../services/courseServices";

import { useAppDispatch } from "../../store/hooks";

import {
  addCourse,
  updateCourseState as updateCourseAction,
} from "../../store/courseslice";

import type { Course } from "../../types/course";

interface Props {
  editingCourse: Course | null;
  onCancelEdit: () => void;
}

function CourseForm({ editingCourse, onCancelEdit }: Props) {
  const dispatch = useAppDispatch();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [difficultyLevel, setDifficultyLevel] =
    useState<Course["difficultyLevel"]>("Beginner");

  const [competency, setCompetency] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (editingCourse) {
      setTitle(editingCourse.title);
      setDescription(editingCourse.description);
      setDifficultyLevel(editingCourse.difficultyLevel);
      setCompetency(editingCourse.competency);
    } else {
      setTitle("");
      setDescription("");
      setDifficultyLevel("Beginner");
      setCompetency("");
    }

    setError("");
  }, [editingCourse]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setLoading(true);
    setError("");

    const course: Course = {
      id: editingCourse?.id ?? crypto.randomUUID(),
      title: title.trim(),
      description: description.trim(),
      difficultyLevel,
      competency: competency.trim(),
      chapters: editingCourse?.chapters ?? [],
    };

    try {
      if (editingCourse) {
        await updateCourse(course);
        dispatch(updateCourseAction(course));
        onCancelEdit();
      } else {
        await createCourse(course);
        dispatch(addCourse(course));

        setTitle("");
        setDescription("");
        setDifficultyLevel("Beginner");
        setCompetency("");
      }
    } catch {
      setError("Could not save the course. Check JSON Server.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card.Root
      overflow="hidden"
      bg="white"
      border="1px solid"
      borderColor="purple.100"
      borderRadius="2xl"
      shadow="lg"
    >
      {/* Gradient Header */}
      <Card.Header
        bg="linear-gradient(110deg, #4338CA, #7C3AED, #9333EA)"
        color="white"
        px={6}
        py={5}
      >
        <HStack justify="space-between" align="center">
          <Box>
            <Heading size="lg" mb={2}>
              {editingCourse ? "Edit Course" : "Create a New Course"}
            </Heading>

            <Text color="purple.100" fontSize="sm">
              {editingCourse
                ? "Update your course information and learning objectives."
                : "Build your learning curriculum by adding basic course details."}
            </Text>
          </Box>

          <Box
            bg="whiteAlpha.200"
            borderRadius="xl"
            p={3}
            display={{ base: "none", sm: "block" }}
          >
            <Text fontSize="2xl">📚</Text>
          </Box>
        </HStack>
      </Card.Header>

      {/* Form Body */}
      <Card.Body p={{ base: 4, md: 6 }}>
        <form onSubmit={handleSubmit}>
          <Stack gap={5}>
            <Box>
              <Heading size="md" color="gray.800" mb={1}>
                Course Information
              </Heading>

              <Text color="gray.500" fontSize="sm">
                Fill in the details below to define your course.
              </Text>
            </Box>

            {/* Course Title */}
            <Field.Root required>
              <Field.Label fontWeight="semibold" color="gray.700">
                Course Title
              </Field.Label>

              <Input
                size="lg"
                bg="blue.50"
                border="1px solid"
                borderColor="blue.100"
                borderRadius="lg"
                _hover={{ borderColor: "blue.300" }}
                _focus={{
                  borderColor: "blue.500",
                  boxShadow: "0 0 0 1px #3182CE",
                }}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Introduction to Biology"
              />
            </Field.Root>

            {/* Description */}
            <Field.Root required>
              <Field.Label fontWeight="semibold" color="gray.700">
                Course Description
              </Field.Label>

              <Textarea
                rows={3}
                bg="purple.50"
                border="1px solid"
                borderColor="purple.100"
                borderRadius="lg"
                resize="vertical"
                _hover={{ borderColor: "purple.300" }}
                _focus={{
                  borderColor: "purple.500",
                  boxShadow: "0 0 0 1px #805AD5",
                }}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe what learners will study in this course..."
              />
            </Field.Root>

            {/* Difficulty and Competency */}
            <SimpleGrid columns={{ base: 1, md: 2 }} gap={5}>
              <Field.Root>
                <Field.Label fontWeight="semibold" color="gray.700">
                  Difficulty Level
                </Field.Label>

                <NativeSelect.Root>
                  <NativeSelect.Field
                    bg="orange.50"
                    border="1px solid"
                    borderColor="orange.100"
                    borderRadius="lg"
                    value={difficultyLevel}
                    onChange={(e) =>
                      setDifficultyLevel(
                        e.target.value as Course["difficultyLevel"]
                      )
                    }
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </NativeSelect.Field>

                  <NativeSelect.Indicator />
                </NativeSelect.Root>
              </Field.Root>

              <Field.Root required>
                <Field.Label fontWeight="semibold" color="gray.700">
                  Competency
                </Field.Label>

                <Input
                  size="lg"
                  bg="green.50"
                  border="1px solid"
                  borderColor="green.100"
                  borderRadius="lg"
                  _hover={{ borderColor: "green.300" }}
                  _focus={{
                    borderColor: "green.500",
                    boxShadow: "0 0 0 1px #38A169",
                  }}
                  value={competency}
                  onChange={(e) => setCompetency(e.target.value)}
                  placeholder="Expected learning competency"
                />
              </Field.Root>
            </SimpleGrid>

            {/* Error Message */}
            {error && (
              <Box
                bg="red.50"
                border="1px solid"
                borderColor="red.200"
                borderRadius="lg"
                p={3}
              >
                <Text color="red.600" fontSize="sm">
                  {error}
                </Text>
              </Box>
            )}

            {/* Action Buttons */}
            <HStack
              justify="flex-end"
              pt={3}
              borderTop="1px solid"
              borderColor="gray.100"
              gap={3}
            >
              {editingCourse && (
                <Button
                  type="button"
                  variant="outline"
                  colorPalette="gray"
                  onClick={onCancelEdit}
                >
                  Cancel
                </Button>
              )}

              <Button
                type="submit"
                loading={loading}
                disabled={
                  !title.trim() ||
                  !description.trim() ||
                  !competency.trim()
                }
                bg="linear-gradient(110deg, #4338CA, #7C3AED)"
                color="white"
                px={7}
                borderRadius="lg"
                _hover={{
                  bg: "linear-gradient(110deg, #3730A3, #6D28D9)",
                  transform: "translateY(-1px)",
                  shadow: "md",
                }}
              >
                {editingCourse ? "Save Changes" : "+ Create Course"}
              </Button>
            </HStack>
          </Stack>
        </form>
      </Card.Body>
    </Card.Root>
  );
}

export default CourseForm;
