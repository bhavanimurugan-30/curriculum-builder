
import {
  Badge,
  Button,
  Card,
  SimpleGrid,
  Stack,
  Text,
} from "@chakra-ui/react";

import type { Concept } from "../../types/course";

interface Props {
  concepts: Concept[];
  onAddConcept: (id: string) => void;
}

function ConceptList({
  concepts,
  onAddConcept,
}: Props) {
  return (
    <Stack gap={3}>
      {concepts.length > 0 ? (
        <SimpleGrid
          columns={{ base: 1, lg: 2 }}
          gap={3}
        >
          {concepts.map((concept) => (
            <Card.Root
              key={concept.id}
              bg="white"
              border="1px solid"
              borderColor="gray.200"
              borderRadius="lg"
              shadow="sm"
            >
              <Card.Body gap={2}>
                <Badge
                  colorPalette="blue"
                  variant="subtle"
                  alignSelf="start"
                >
                  Concept
                </Badge>

                <Card.Title color="gray.800">
                  {concept.title}
                </Card.Title>

                <Text color="gray.600" fontSize="sm">
                  {concept.description}
                </Text>

                <Button
                  size="sm"
                  colorPalette="green"
                  variant="subtle"
                  alignSelf="start"
                  onClick={() => onAddConcept(concept.id)}
                >
                  + Add Concept
                </Button>
              </Card.Body>
            </Card.Root>
          ))}
        </SimpleGrid>
      ) : (
        <Text color="gray.500" fontSize="sm">
          No concepts match your search.
        </Text>
      )}
    </Stack>
  );
}

export default ConceptList;
