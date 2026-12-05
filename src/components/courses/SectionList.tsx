import { Heading, Stack } from "@chakra-ui/react";
import type { Section } from "../../types/course";
import SectionItem from "./SectionItem";

function SectionList({ sections }: { sections: Section[] }) {
  return (
    <Stack gap={2}>
      <Heading size="md">Sections</Heading>
      {sections.map((section) => (
        <SectionItem key={section.id} section={section} />
      ))}
    </Stack>
  );
}

export default SectionList;