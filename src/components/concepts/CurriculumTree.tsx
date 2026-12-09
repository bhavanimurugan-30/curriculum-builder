
import {
  Accordion,
  Box,
  Button,
  Heading,
  Stack,
  Text,
} from "@chakra-ui/react";

import { useAppSelector } from "../../store/hooks";

interface CurriculumTreeProps {
  selectedSectionId: string;
  onSelectSection: (id: string) => void;
}

function CurriculumTree({
  selectedSectionId,
  onSelectSection,
}: CurriculumTreeProps) {
  const courses = useAppSelector(
    (state) => state.course.courses
  );

  return (
    <Box
      bg="white"
      p={4}
      borderRadius="lg"
      border="1px solid"
      borderColor="gray.200"
    >
      <Heading size="md" mb={3}>
        Curriculum Structure
      </Heading>

      {courses.length > 0 ? (
        <Accordion.Root collapsible multiple>
          {courses.map((course) => (
            <Accordion.Item key={course.id} value={course.id}>
              <Accordion.ItemTrigger>
                <Accordion.ItemIndicator />

                <Text fontWeight="semibold">
                  {course.title}
                </Text>
              </Accordion.ItemTrigger>

              <Accordion.ItemContent>
                <Accordion.ItemBody>
                  <Stack gap={2}>
                    {course.chapters.map((chapter) => (
                      <Box key={chapter.id} pl={3}>
                        <Text fontWeight="medium" mb={1}>
                          {chapter.name}
                        </Text>

                        {chapter.sections.map((section) => (
                          <Button
                            key={section.id}
                            size="sm"
                            w="100%"
                            justifyContent="start"
                            variant={
                              selectedSectionId === section.id
                                ? "solid"
                                : "ghost"
                            }
                            colorPalette="blue"
                            onClick={() =>
                              onSelectSection(section.id)
                            }
                          >
                            {section.name}
                          </Button>
                        ))}
                      </Box>
                    ))}
                  </Stack>
                </Accordion.ItemBody>
              </Accordion.ItemContent>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      ) : (
        <Text color="gray.500">
          No courses available. Create a course first.
        </Text>
      )}
    </Box>
  );
}

export default CurriculumTree;
