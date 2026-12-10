
import { Card, Heading, SimpleGrid, Text } from "@chakra-ui/react";
import type { Course } from "../../types/course";

function CourseSummary({ course }: { course: Course }) {
  const chapters = course.chapters.length;

  const sections = course.chapters.reduce(
    (total, chapter) => total + chapter.sections.length,
    0
  );

  const concepts = course.chapters.reduce(
    (total, chapter) =>
      total +
      chapter.sections.reduce(
        (sectionTotal, section) =>
          sectionTotal + section.conceptIds.length,
        0
      ),
    0
  );

  const duration = course.chapters.reduce(
    (total, chapter) =>
      total +
      chapter.sections.reduce(
        (sectionTotal, section) => sectionTotal + section.duration,
        0
      ),
    0
  );

  const items = [
    {
      label: "Chapters",
      value: chapters,
      bg: "#E8F7F2",
      color: "#28765B",
    },
    {
      label: "Sections",
      value: sections,
      bg: "#F0ECF8",
      color: "#655080",
    },
    {
      label: "Concepts",
      value: concepts,
      bg: "#FCEDEF",
      color: "#A65F70",
    },
    {
      label: "Duration",
      value: `${duration} hrs`,
      bg: "#EAF2FC",
      color: "#416A9E",
    },
  ];

  return (
    <>
      <Heading size="lg" color="#353044">
        Course Summary
      </Heading>

      <SimpleGrid columns={{ base: 2, md: 4 }} gap={3}>
        {items.map((item) => (
          <Card.Root
            key={item.label}
            bg={item.bg}
            border="1px solid"
            borderColor={item.color + "25"}
            borderRadius="xl"
            boxShadow="sm"
          >
            <Card.Body gap={2}>
              <Text color="gray.600" fontSize="sm">
                {item.label}
              </Text>

              <Heading size="xl" color={item.color}>
                {item.value}
              </Heading>
            </Card.Body>
          </Card.Root>
        ))}
      </SimpleGrid>
    </>
  );
}

export default CourseSummary;
