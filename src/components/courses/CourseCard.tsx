
import {
  Badge,
  Button,
  Card,
  HStack,
  Text,
} from "@chakra-ui/react";

import { useNavigate } from "react-router-dom";
import type { Course } from "../../types/course";

interface Props {
  course: Course;
  onEdit?: (course: Course) => void;
  onDelete?: (id: string) => void;
}

const cardColors = [
  "blue.50",
  "purple.50",
  "pink.50",
  "orange.50",
  "green.50",
  "teal.50",
];

function CourseCard({ course, onEdit, onDelete }: Props) {
  const navigate = useNavigate();

  const color = cardColors[
    course.title.length % cardColors.length
  ];

  return (
    <Card.Root
      bg={color}
      border="1px solid"
      borderColor="gray.200"
      borderRadius="xl"
      shadow="sm"
    >
      <Card.Body py={4} px={5}>
        <HStack justify="space-between" align="center" wrap="wrap">
          <Text fontSize="md" fontWeight="bold" color="gray.800">
            {course.title}
          </Text>

          <HStack gap={2} wrap="wrap">
            <Button
              size="sm"
              colorPalette="blue"
              variant="subtle"
              onClick={() => onEdit?.(course)}
            >
              Edit
            </Button>

            <Button
              size="sm"
              colorPalette="green"
              variant="subtle"
              onClick={() =>
                navigate(`/coursebuilder/${course.id}`)
              }
            >
              Manage Curriculum
            </Button>

            <Button
              size="sm"
              colorPalette="red"
              variant="subtle"
              onClick={() => onDelete?.(course.id)}
            >
              Delete
            </Button>
          </HStack>
        </HStack>
      </Card.Body>
    </Card.Root>
  );
}

export default CourseCard;
