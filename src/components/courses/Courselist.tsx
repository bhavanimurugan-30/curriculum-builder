import { Heading, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import { useCourse } from "../../context/coursecontext";
import CourseCard from "./CourseCard";

function CourseList() {
  const { state } = useCourse();

  return (
    <Stack gap={3}>
      <Heading size="lg">All Courses</Heading>

      <SimpleGrid columns={{ base: 1, md: 2 }} gap={4}>
        {state.courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </SimpleGrid>

      {!state.courses.length && (
        <Text color="gray.500">No courses available.</Text>
      )}
    </Stack>
  );
}

export default CourseList;