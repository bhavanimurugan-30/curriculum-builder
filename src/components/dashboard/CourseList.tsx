
import { Card, Heading, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import { useCourse } from "../../context/coursecontext";

function CourseList() {
  const { state } = useCourse();

  return (
    <Stack gap={3}>
      <Heading size="lg">Recent Courses</Heading>

      <SimpleGrid columns={{ base: 1, md: 2 }} gap={3}>
        {state.courses.map((course) => (
          <Card.Root key={course.id} bg="white">
            <Card.Body>
              <Card.Title>{course.title}</Card.Title>
              <Text color="gray.600">{course.description}</Text>
            </Card.Body>
          </Card.Root>
        ))}
      </SimpleGrid>
    </Stack>
  );
}

export default CourseList;
