
import {
  Badge,
  Box,
  Card,
  Heading,
  SimpleGrid,
  Stack,
  Text,
} from "@chakra-ui/react";

import { useCourses } from "../../queries/courseQueries";

function CourseList() {
  const {
    data: courses = [],
    isLoading,
    isError,
  } = useCourses();

  const colors = [
    { bg: "#EFF6FF", accent: "#2563EB" },
    { bg: "#FAF5FF", accent: "#9333EA" },
    { bg: "#F0FDFA", accent: "#0F766E" },
    { bg: "#FFF7ED", accent: "#C2410C" },
  ];

  if (isLoading) {
    return <Text color="gray.500">Loading courses...</Text>;
  }

  if (isError) {
    return <Text color="red.500">Failed to load courses.</Text>;
  }

  return (
    <Stack gap={3}>
      {courses.length > 0 ? (
        <SimpleGrid columns={{ base: 1, md: 2 }} gap={5}>
          {courses.map((course, index) => {
            const color = colors[index % colors.length];

            const totalSections = course.chapters.reduce(
              (total, chapter) =>
                total + chapter.sections.length,
              0
            );

            return (
              <Card.Root
                key={course.id}
                bg="white"
                border="1px solid"
                borderColor="gray.200"
                borderRadius="xl"
                shadow="sm"
                overflow="hidden"
                transition="all 0.2s"
                _hover={{
                  transform: "translateY(-3px)",
                  shadow: "md",
                }}
              >
                <Box h="5px" bg={color.accent} />

                <Card.Body gap={3} p={5}>
                  <Box
                    bg={color.bg}
                    p={3}
                    borderRadius="lg"
                    alignSelf="flex-start"
                  >
                    <Text
                      color={color.accent}
                      fontWeight="bold"
                      fontSize="sm"
                    >
                      COURSE
                    </Text>
                  </Box>

                  <Heading size="md" color="gray.800">
                    {course.title}
                  </Heading>

                  <Text color="gray.600" fontSize="sm">
                    {course.description || "No description available."}
                  </Text>

                  <Badge
                    colorPalette={
                      course.difficultyLevel === "Beginner"
                        ? "green"
                        : course.difficultyLevel === "Intermediate"
                        ? "orange"
                        : "purple"
                    }
                    alignSelf="flex-start"
                    px={3}
                    py={1}
                    borderRadius="full"
                  >
                    {course.difficultyLevel}
                  </Badge>

                  <Box borderTop="1px solid" borderColor="gray.100" pt={3}>
                    <Text color="gray.500" fontSize="sm">
                      {course.chapters.length} Chapters
                      {" · "}
                      {totalSections} Sections
                    </Text>
                  </Box>
                </Card.Body>
              </Card.Root>
            );
          })}
        </SimpleGrid>
      ) : (
        <Text color="gray.500">
          No courses available yet. Create your first course.
        </Text>
      )}
    </Stack>
  );
}

export default CourseList;
