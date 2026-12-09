
import {
  Card,
  Heading,
  SimpleGrid,
  Text,
} from "@chakra-ui/react";

import { useAppSelector } from "../../store/hooks";

function SummaryCards() {
  const courses = useAppSelector(
    (state) => state.course.courses
  );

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
      color: "blue",
    },
    {
      title: "Total Chapters",
      value: totalChapters,
      color: "purple",
    },
    {
      title: "Total Sections",
      value: totalSections,
      color: "teal",
    },
    {
      title: "Concept Attachments",
      value: totalConcepts,
      color: "orange",
    },
  ];

  return (
    <SimpleGrid columns={{ base: 1, sm: 2, xl: 4 }} gap={4}>
      {items.map((item) => (
        <Card.Root
          key={item.title}
          bg="white"
          border="1px solid"
          borderColor="gray.200"
          shadow="sm"
          overflow="hidden"
        >
          <Card.Body gap={2}>
            <Text color="gray.600" fontWeight="medium">
              {item.title}
            </Text>

            <Heading size="2xl" color={`${item.color}.600`}>
              {item.value}
            </Heading>
          </Card.Body>
        </Card.Root>
      ))}
    </SimpleGrid>
  );
}

export default SummaryCards;
