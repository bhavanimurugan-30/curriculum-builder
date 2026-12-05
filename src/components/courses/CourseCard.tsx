import { Badge, Button, Card, HStack, Text } from "@chakra-ui/react";
import type { Course } from "../../types/course";
interface Props 
{ course: Course;
     onDelete?: (id: string) => void; }

function CourseCard({ course, onDelete }: Props) 
{ return ( <Card.Root bg="white" border="1px solid" borderColor="gray.200">
    <Card.Body gap={3}>
        <HStack justify="space-between" align="start">
            <Card.Title>{course.title}</Card.Title>
            <Badge colorPalette="blue">{course.difficultyLevel}</Badge>
            </HStack>
            <Text color="gray.600">{course.description}</Text>
            <Text fontSize="sm"><b>Competency:</b> {course.competency}</Text>
            <Text fontSize="sm" color="gray.500">{course.chapters.length}
                 chapters · {course.chapters.reduce((n, c) => n + c.sections.length, 0)} 
                 sections</Text>
                 {onDelete && <HStack justify="end">
                    <Button size="sm" colorPalette="red" variant="outline"
                     onClick={() => onDelete(course.id)}>Delete</Button>
                     </HStack>}
                     </Card.Body>
                     </Card.Root>); }
export default CourseCard;
