
import {
  Card,
  Heading,
  SimpleGrid,
  Stack,
  Text,
} from "@chakra-ui/react";

import { useAppSelector } from "../../store/hooks";

function CourseList() {
  const courses = useAppSelector(
    (state) => state.course.courses
  );

  return (
    <Stack gap={3}>
      <Heading size="lg">Recent Courses</Heading>

      <SimpleGrid columns={{ base: 1, md: 2 }} gap={3}>
        {courses.map((course) => (
          <Card.Root key={course.id} bg="white">
            <Card.Body>
              <Card.Title>{course.title}</Card.Title>

              <Text color="gray.600">
                {course.description}
              </Text>
            </Card.Body>
          </Card.Root>
        ))}
      </SimpleGrid>

      {!courses.length && (
        <Text color="gray.500">
          No courses available yet.
        </Text>
      )}
    </Stack>
  );
}

export default CourseList;
