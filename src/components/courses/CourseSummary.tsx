import { SimpleGrid, Card, Heading, Text } from "@chakra-ui/react";
import type { Course } from "../../types/course";

interface CourseSummaryProps {
  course: Course;
}

function CourseSummary({ course }: CourseSummaryProps) {
  const totalChapters = course.chapters.length;

  const totalSections = course.chapters.reduce(
    (total, chapter) => total + chapter.sections.length,
    0
  );

  const totalConcepts = course.chapters.reduce(
    (total, chapter) =>
      total +
      chapter.sections.reduce(
        (sectionTotal, section) =>
          sectionTotal + section.conceptIds.length,
        0
      ),
    0
  );

  const totalDuration = course.chapters.reduce(
    (total, chapter) =>
      total +
      chapter.sections.reduce(
        (sectionTotal, section) => sectionTotal + section.duration,
        0
      ),
    0
  );

  const summaryItems = [
    { title: "Total Chapters", value: totalChapters },
    { title: "Total Sections", value: totalSections },
    { title: "Total Concepts", value: totalConcepts },
    { title: "Total Duration", value: `${totalDuration} hrs` },
  ];

  return (
    <div className="course-summary">
      <Heading size="lg" mb={4}>
        Course Summary
      </Heading>

      <SimpleGrid columns={{ base: 1, sm: 2, lg: 4 }} gap={4}>
        {summaryItems.map((item) => (
          <Card.Root
            key={item.title}
            variant="outline"
            borderRadius="lg"
            shadow="sm"
          >
            <Card.Body>
              <Text color="gray.500" fontSize="sm">
                {item.title}
              </Text>

              <Heading size="2xl" mt={2}>
                {item.value}
              </Heading>
            </Card.Body>
          </Card.Root>
        ))}
      </SimpleGrid>
    </div>
  );
}

export default CourseSummary;