
import {
  Badge,
  Box,
  Card,
  Heading,
  HStack,
  SimpleGrid,
  Stack,
  Text,
} from "@chakra-ui/react";

import { useAppSelector } from "../store/hooks";
import SummaryCards from "../components/dashboard/SummaryCards";

function Dashboard() {
  // Get courses from Redux store
  const courses = useAppSelector((state) => state.course.courses);

  return (
    <Stack gap={7}>
      <Box>
        <Heading size="2xl" color="gray.800">
          Dashboard
        </Heading>

        <Text color="gray.600" mt={2}>
          Welcome to your Course Curriculum Builder workspace.
        </Text>
      </Box>

      <SummaryCards />

      <Box>
        <HStack justify="space-between" mb={4}>
          <Heading size="lg">Recent Courses</Heading>

          <Badge colorPalette="blue">
            {courses.length} courses
          </Badge>
        </HStack>

        {courses.length ? (
          <SimpleGrid columns={{ base: 1, lg: 2 }} gap={4}>
            {courses.map((course) => (
              <Card.Root
                key={course.id}
                bg="white"
                border="1px solid"
                borderColor="gray.200"
              >
                <Card.Body gap={3}>
                  <HStack justify="space-between">
                    <Heading size="md">
                      {course.title}
                    </Heading>

                    <Badge
                      colorPalette={
                        course.difficultyLevel === "Beginner"
                          ? "green"
                          : course.difficultyLevel === "Intermediate"
                            ? "orange"
                            : "purple"
                      }
                    >
                      {course.difficultyLevel}
                    </Badge>
                  </HStack>

                  <Text color="gray.600">
                    {course.description}
                  </Text>

                  <Text fontSize="sm" color="gray.500">
                    {course.chapters.length} chapters ·{" "}
                    {course.chapters.reduce(
                      (total, chapter) =>
                        total + chapter.sections.length,
                      0
                    )}{" "}
                    sections
                  </Text>
                </Card.Body>
              </Card.Root>
            ))}
          </SimpleGrid>
        ) : (
          <Text color="gray.500">
            No courses available yet. Create your first course from Courses.
          </Text>
        )}
      </Box>
    </Stack>
  );
}

export default Dashboard;
