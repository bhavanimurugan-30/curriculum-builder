
import { Heading, SimpleGrid, Stack, Text } from "@chakra-ui/react";

import { useAppSelector } from "../../store/hooks";
import CourseCard from "./CourseCard";

function CourseList() {
  const courses = useAppSelector(
    (state) => state.course.courses
  );

  return (
    <Stack gap={3}>
      <Heading size="lg">All Courses</Heading>

      <SimpleGrid columns={{ base: 1, md: 2 }} gap={4}>
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </SimpleGrid>

      {!courses.length && (
        <Text color="gray.500">
          No courses available.
        </Text>
      )}
    </Stack>
  );
}

export default CourseList;
