
import {
  Box,
  Card,
  Heading,
  SimpleGrid,
  Text,
} from "@chakra-ui/react";

import { useCourses } from "../../queries/courseQueries";

function SummaryCards() {
  const {
    data: courses = [],
    isLoading,
  } = useCourses();

  const totalChapters = courses.reduce(
    (total, course) => total + course.chapters.length,
    0
  );

  const totalSections = courses.reduce(
    (total, course) =>
      total +
      course.chapters.reduce(
        (chapterTotal, chapter) =>
          chapterTotal + chapter.sections.length,
        0
      ),
    0
  );

  const totalConcepts = courses.reduce(
    (total, course) =>
      total +
      course.chapters.reduce(
        (chapterTotal, chapter) =>
          chapterTotal +
          chapter.sections.reduce(
            (sectionTotal, section) =>
              sectionTotal + section.conceptIds.length,
            0
          ),
        0
      ),
    0
  );

  const items = [
    {
      title: "Total Courses",
      value: courses.length,
      color: "#2563EB",
      bg: "#EFF6FF",
      accent: "#BFDBFE",
      label: "COURSES",
    },
    {
      title: "Total Chapters",
      value: totalChapters,
      color: "#9333EA",
      bg: "#FAF5FF",
      accent: "#E9D5FF",
      label: "CHAPTERS",
    },
    {
      title: "Total Sections",
      value: totalSections,
      color: "#0F766E",
      bg: "#F0FDFA",
      accent: "#99F6E4",
      label: "SECTIONS",
    },
    {
      title: "Concept Attachments",
      value: totalConcepts,
      color: "#C2410C",
      bg: "#FFF7ED",
      accent: "#FED7AA",
      label: "CONCEPTS",
    },
  ];

  if (isLoading) {
    return <Text color="gray.500">Loading summary...</Text>;
  }

  return (
    <SimpleGrid columns={{ base: 1, sm: 2, xl: 4 }} gap={5}>
      {items.map((item) => (
        <Card.Root
          key={item.title}
          bg={item.bg}
          border="1px solid"
          borderColor={item.accent}
          borderRadius="xl"
          overflow="hidden"
          shadow="sm"
          transition="all 0.2s"
          _hover={{ transform: "translateY(-4px)", shadow: "md" }}
        >
          <Card.Body gap={3} p={5}>
            <Box
              bg={item.accent}
              px={3}
              py={1}
              borderRadius="full"
              alignSelf="flex-start"
            >
              <Text
                color={item.color}
                fontSize="xs"
                fontWeight="bold"
                letterSpacing="wide"
              >
                {item.label}
              </Text>
            </Box>

            <Heading size="2xl" color={item.color}>
              {item.value}
            </Heading>

            <Text color="gray.700" fontWeight="semibold">
              {item.title}
            </Text>
          </Card.Body>
        </Card.Root>
      ))}
    </SimpleGrid>
  );
}

export default SummaryCards;
