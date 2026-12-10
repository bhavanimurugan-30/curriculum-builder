
import {
  Button,
  Card,
  SimpleGrid,
  Stack,
  Text,
} from "@chakra-ui/react";

import type { Concept } from "../../types/course";

interface Props {
  Concepts: Concept[];
  onRemoveConcept: (id: string) => void;
}

function AttachedConcepts({
  Concepts,
  onRemoveConcept,
}: Props) {
  return (
    <Stack gap={3}>
      {Concepts.length > 0 ? (
        <SimpleGrid
          columns={{ base: 1, lg: 2 }}
          gap={3}
        >
          {Concepts.map((concept) => (
            <Card.Root
              key={concept.id}
              bg="#EEF3FA"
              border="1px solid"
              borderColor="#D6E1F0"
              borderRadius="lg"
              shadow="sm"
            >
              <Card.Body gap={2}>
                <Card.Title color="gray.800">
                  {concept.title}
                </Card.Title>

                <Text fontSize="sm" color="gray.600">
                  {concept.description}
                </Text>

                <Button
                  size="sm"
                  colorPalette="red"
                  variant="outline"
                  alignSelf="start"
                  onClick={() => onRemoveConcept(concept.id)}
                >
                  Remove
                </Button>
              </Card.Body>
            </Card.Root>
          ))}
        </SimpleGrid>
      ) : (
        <Text color="gray.500" fontSize="sm">
          No concepts attached yet.
        </Text>
      )}
    </Stack>
  );
}

export default AttachedConcepts;
