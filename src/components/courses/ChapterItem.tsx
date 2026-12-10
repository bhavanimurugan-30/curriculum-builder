
import { Card, Text } from "@chakra-ui/react";
import type { Chapter } from "../../types/course";

function ChapterItem({ chapter }: { chapter: Chapter }) {
  return (
    <Card.Root
      bg="#FCEDEF"
      border="1px solid"
      borderColor="#F2D9DF"
      borderRadius="xl"
      boxShadow="sm"
    >
      <Card.Body gap={2}>
        <Card.Title color="#8F5365">
          {chapter.name}
        </Card.Title>

        <Text color="gray.600">
          {chapter.description}
        </Text>
      </Card.Body>
    </Card.Root>
  );
}

export default ChapterItem;
