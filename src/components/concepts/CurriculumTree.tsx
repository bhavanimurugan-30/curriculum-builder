import { Accordion, Box, Button, Heading, Stack, Text } from "@chakra-ui/react";
import { useCourse } from "../../context/coursecontext";
function CurriculumTree({ selectedSectionId, onSelectSection }: 
    { selectedSectionId: string; onSelectSection: (id: string) => void }) {
 const { state } = useCourse();
 return <Box bg="white" p={4} borderRadius="lg" border="1px solid" borderColor="gray.200">
    <Heading size="md" mb={3}>Curriculum Structure</Heading>
    <Accordion.Root collapsible multiple>
 {state.courses.map(course => 
 <Accordion.Item key={course.id} value={course.id}>
    <Accordion.ItemTrigger>
        <Accordion.ItemIndicator />
        <Text fontWeight="semibold">{course.title}</Text>
        </Accordion.ItemTrigger>
        <Accordion.ItemContent>
            <Accordion.ItemBody>
                <Stack gap={2}>{course.chapters.map(chapter =>
                     <Box key={chapter.id} pl={3}>
                        <Text fontWeight="medium" mb={1}>{chapter.name}</Text>
                        {chapter.sections.map(section =>
                             <Button key={section.id} size="sm" w="100%" justifyContent="start" variant={selectedSectionId === section.id ? "solid" : "ghost"} colorPalette="blue" onClick={() => onSelectSection(section.id)}>{section.name}</Button>)}
                             </Box>)}
                             </Stack>
                             </Accordion.ItemBody>
                             </Accordion.ItemContent>
                             </Accordion.Item>)}
 </Accordion.Root>
 </Box>;
}
export default CurriculumTree;
