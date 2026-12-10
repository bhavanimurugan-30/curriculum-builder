
import {
  Accordion,
  Box,
  Button,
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
    <Box>
      {courses.length > 0 ? (
        <Accordion.Root collapsible multiple>
          {courses.map((course) => (
            <Accordion.Item
              key={course.id}
              value={course.id}
            >
              <Accordion.ItemTrigger>
                <Accordion.ItemIndicator />

                <Text fontWeight="semibold" color="gray.800">
                  {course.title}
                </Text>
              </Accordion.ItemTrigger>

              <Accordion.ItemContent>
                <Accordion.ItemBody>
                  <Stack gap={3}>
                    {course.chapters.map((chapter) => (
                      <Box key={chapter.id} pl={3}>
                        <Text
                          fontWeight="medium"
                          color="gray.700"
                          mb={2}
                        >
                          {chapter.name}
                        </Text>

                        <Stack gap={1}>
                          {chapter.sections.map((section) => (
                            <Button
                              key={section.id}
                              size="sm"
                              w="100%"
                              justifyContent="start"
                              variant={
                                selectedSectionId === section.id
                                  ? "subtle"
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
                        </Stack>
                      </Box>
                    ))}
                  </Stack>
                </Accordion.ItemBody>
              </Accordion.ItemContent>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      ) : (
        <Text color="gray.500" fontSize="sm">
          No courses available. Create a course first.
        </Text>
      )}
    </Box>
  );
}

export default CurriculumTree;
