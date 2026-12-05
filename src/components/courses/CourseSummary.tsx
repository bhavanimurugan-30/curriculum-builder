import { Card, Heading, SimpleGrid, Text } from "@chakra-ui/react";
import type { Course } from "../../types/course";

function CourseSummary({ course }: { course: Course }) {
  const chapters = course.chapters.length;
  const sections = course.chapters.reduce(
    (total, chapter) => total + chapter.sections.length,
    0,
  );
  const concepts = course.chapters.reduce(
    (total, chapter) =>
      total +
      chapter.sections.reduce(
        (sectionTotal, section) => sectionTotal + section.conceptIds.length,
        0,
      ),
    0,
  );
  const duration = course.chapters.reduce(
    (total, chapter) =>
      total +
      chapter.sections.reduce(
        (sectionTotal, section) => sectionTotal + section.duration,
        0,
      ),
    0,
  );

  const items = [
    { label: "Chapters", value: chapters },
    { label: "Sections", value: sections },
    { label: "Concepts", value: concepts },
    { label: "Duration", value: `${duration} hrs` },
  ];

  return (
    <>
      <Heading size="lg">Course Summary</Heading>
      <SimpleGrid columns={{ base: 2, md: 4 }} gap={3}>
        {items.map((item) => (
          <Card.Root key={item.label} bg="blue.50" border="0">
            <Card.Body>
              <Text color="gray.600" fontSize="sm">
                {item.label}
              </Text>
              <Heading color="blue.700" size="xl">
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