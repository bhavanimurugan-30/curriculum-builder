
import { Badge, Card, HStack, Text } from "@chakra-ui/react";
import type { Section } from "../../types/course";

function SectionItem({ section }: { section: Section }) {
  return (
    <Card.Root
      bg="#EAF2FC"
      border="1px solid"
      borderColor="#D6E4F5"
      borderRadius="lg"
      boxShadow="sm"
    >
      <Card.Body gap={2}>
        <HStack justify="space-between">
          <Card.Title color="#416A9E">
            {section.name}
          </Card.Title>

          <Badge colorPalette="blue">
            {section.duration} hr
          </Badge>
        </HStack>

        <Text color="gray.600">
          {section.description}
        </Text>

        <Text fontSize="sm" color="#526F99">
          Attached concepts: {section.conceptIds.length}
        </Text>
      </Card.Body>
    </Card.Root>
  );
}

export default SectionItem;
