import { Badge, Button, Card, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import type { Concept } from "../../types/course";
function ConceptList({ concepts, onAddConcept }:
     { concepts: Concept[]; onAddConcept: (id: string) => void }) 
     { return <Stack gap={3}>
        <Text fontWeight="semibold">Available Concepts</Text>
        <SimpleGrid columns={{ base: 1, lg: 2 }} gap={3}>
            {concepts.map(c =>
             <Card.Root key={c.id} bg="white">
                <Card.Body gap={2}>
                    <Badge colorPalette="blue" alignSelf="start">Concept</Badge>
                    <Card.Title>{c.title}</Card.Title>
                    <Text color="gray.600" fontSize="sm">{c.description}</Text>
                    <Button size="sm" colorPalette="blue" alignSelf="start" onClick={() => onAddConcept(c.id)}>Add Concept</Button>
                    </Card.Body>
                    </Card.Root>)}
                    </SimpleGrid>
                    {!concepts.length && <Text color="gray.500">No concepts match your search.</Text>}
                    </Stack>; 
                    }
export default ConceptList;
