
import { useState, type FormEvent } from "react";

import {
  Button,
  Card,
  Field,
  Input,
  NativeSelect,
  Stack,
  Text,
  Textarea,
} from "@chakra-ui/react";

import { createCourse } from "../../services/courseServices";

import { useAppDispatch } from "../../store/hooks";
import { addCourse } from "../../store/courseslice";

import type { Course } from "../../types/course";

function CourseForm() {
  const dispatch = useAppDispatch();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [difficultyLevel, setDifficultyLevel] =
    useState<Course["difficultyLevel"]>("Beginner");

  const [competency, setCompetency] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setLoading(true);
    setError("");

    const course: Course = {
      id: crypto.randomUUID(),
      title: title.trim(),
      description: description.trim(),
      difficultyLevel,
      competency: competency.trim(),
      chapters: [],
    };

    try {
      // Save course in JSON Server
      await createCourse(course);

      // Update Redux Store
      dispatch(addCourse(course));

      // Reset form
      setTitle("");
      setDescription("");
      setCompetency("");
      setDifficultyLevel("Beginner");

    } catch {
      setError(
        "Could not save the course. Check that JSON Server is running at localhost:3000."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card.Root bg="white" border="1px solid" borderColor="gray.200">
      <Card.Header>
        <Card.Title>Create a Course</Card.Title>

        <Card.Description>
          Enter the basic details to add a new course.
        </Card.Description>
      </Card.Header>

      <Card.Body>
        <form onSubmit={handleSubmit}>
          <Stack gap={4}>

            <Field.Root required>
              <Field.Label>Course title</Field.Label>

              <Input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Introduction to Biology"
              />
            </Field.Root>

            <Field.Root required>
              <Field.Label>Description</Field.Label>

              <Textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="What will learners study?"
              />
            </Field.Root>

            <Field.Root>
              <Field.Label>Difficulty level</Field.Label>

              <NativeSelect.Root>
                <NativeSelect.Field
                  value={difficultyLevel}
                  onChange={(e) =>
                    setDifficultyLevel(
                      e.target.value as Course["difficultyLevel"]
                    )
                  }
                >
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                </NativeSelect.Field>

                <NativeSelect.Indicator />
              </NativeSelect.Root>
            </Field.Root>

            <Field.Root required>
              <Field.Label>Competency</Field.Label>

              <Input
                value={competency}
                onChange={(e) => setCompetency(e.target.value)}
                placeholder="Expected learning competency"
              />
            </Field.Root>

            {error && (
              <Text color="red.600" fontSize="sm">
                {error}
              </Text>
            )}

            <Button
              type="submit"
              colorPalette="blue"
              loading={loading}
              disabled={
                !title.trim() ||
                !description.trim() ||
                !competency.trim()
              }
            >
              Save Course
            </Button>

          </Stack>
        </form>
      </Card.Body>
    </Card.Root>
  );
}

export default CourseForm;
