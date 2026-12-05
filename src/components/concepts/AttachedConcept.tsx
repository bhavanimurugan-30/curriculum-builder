import { Button, Card, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import type { Concept } from "../../types/course";
function AttachedConcepts({ concepts, onRemoveConcept }:
     { concepts: Concept[]; onRemoveConcept: (id: string) => void })
      { return <Stack gap={3}>
        <Text fontWeight="semibold">Attached Concepts ({concepts.length})</Text>
        {concepts.length ? <SimpleGrid columns={{ base: 1, lg: 2 }} gap={3}>
                {concepts.map(c => 
                <Card.Root key={c.id} bg="blue.50">
                    <Card.Body gap={2}>
                        <Card.Title>{c.title}</Card.Title>
                        <Text fontSize="sm" color="gray.600">{c.description}</Text>
                        <Button size="sm" colorPalette="red" variant="outline" alignSelf="start" onClick={() =>
                         onRemoveConcept(c.id)}>Remove</Button>
                         </Card.Body>
                         </Card.Root>)}
                         </SimpleGrid>: <Text color="gray.500">No concepts attached yet.</Text>}
                          </Stack>; }
export default AttachedConcepts;
