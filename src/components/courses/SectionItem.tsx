import { Badge, Card, HStack, Text } from "@chakra-ui/react";
import type { Section } from "../../types/course";

function SectionItem({ section }: { section: Section }) {
  return (
    <Card.Root bg="gray.50">
      <Card.Body gap={1}>
        <HStack justify="space-between">
          <Card.Title>{section.name}</Card.Title>
          <Badge colorPalette="blue">{section.duration} hr</Badge>
        </HStack>

        <Text color="gray.600">{section.description}</Text>
        <Text fontSize="sm">
          Attached concepts: {section.conceptIds.length}
        </Text>
      </Card.Body>
    </Card.Root>
  );
}

export default SectionItem;