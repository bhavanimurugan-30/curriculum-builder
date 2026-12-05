import { Card, Text } from "@chakra-ui/react";
import type { Chapter } from "../../types/course";
function ChapterItem({ chapter }: { chapter: Chapter }) 
{ return (
<Card.Root bg="white">
    <Card.Body>
        <Card.Title>{chapter.name}</Card.Title>
        <Text color="gray.600">{chapter.description}</Text>
        </Card.Body>
        </Card.Root>); 
        }
export default ChapterItem;
