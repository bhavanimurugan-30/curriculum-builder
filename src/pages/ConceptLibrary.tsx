import { useState } from "react";
import {
  Alert,
  Box,
  Button,
  Heading,
  SimpleGrid,
  Stack,
  Text,
} from "@chakra-ui/react";

import { useCourse } from "../context/coursecontext";
import { updateCourse } from "../services/courseServices";

import CurriculumTree from "../components/concepts/CurriculumTree";
import ConceptSearch from "../components/concepts/ConceptSearch";
import ConceptList from "../components/concepts/ConceptList";
import AttachedConcepts from "../components/concepts/AttachedConcept";

function ConceptLibrary() {
  const { state, dispatch } = useCourse();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSectionId, setSelectedSectionId] = useState("section-1");
  const [saving, setSaving] = useState(false);

  const [saveMessage, setSaveMessage] = useState("");
  const [saveStatus, setSaveStatus] = useState<"success" | "error">(
    "success",
  );

  const filtered = state.concepts.filter((concept) =>
    concept.title.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const selected = state.courses
    .flatMap((course) => course.chapters)
    .flatMap((chapter) => chapter.sections)
    .find((section) => section.id === selectedSectionId);

  const attached = state.concepts.filter((concept) =>
    selected?.conceptIds.includes(concept.id),
  );

  function changeAttachment(
    conceptId: string,
    type: "ATTACH_CONCEPT" | "REMOVE_CONCEPT",
  ) {
    const course = state.courses.find((c) =>
      c.chapters.some((ch) =>
        ch.sections.some((s) => s.id === selectedSectionId),
      ),
    );

    const chapter = course?.chapters.find((ch) =>
      ch.sections.some((s) => s.id === selectedSectionId),
    );

    if (course && chapter) {
      dispatch({
        type,
        payload: {
          courseId: course.id,
          chapterId: chapter.id,
          sectionId: selectedSectionId,
          conceptId,
        },
      });
    }
  }

  async function saveChanges() {
    const course = state.courses.find((c) =>
      c.chapters.some((ch) =>
        ch.sections.some((s) => s.id === selectedSectionId),
      ),
    );

    if (!course) return;

    setSaving(true);
    setSaveMessage("");

    try {
      await updateCourse(course);
      setSaveStatus("success");
      setSaveMessage("Concept attachments saved successfully.");
    } catch {
      setSaveStatus("error");
      setSaveMessage(
        "Could not save changes. Check that JSON Server is running.",
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <Stack gap={6}>
      <Box>
        <Heading size="2xl">Concept Library</Heading>
        <Text color="gray.600" mt={2}>
          Browse reusable concepts and attach them to curriculum sections.
        </Text>
      </Box>

      {saveMessage && (
        <Alert.Root status={saveStatus}>
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Description>{saveMessage}</Alert.Description>
          </Alert.Content>
        </Alert.Root>
      )}

      <SimpleGrid columns={{ base: 1, xl: 2 }} gap={5}>
        <Stack gap={4}>
          <CurriculumTree
            selectedSectionId={selectedSectionId}
            onSelectSection={setSelectedSectionId}
          />

          <Box
            bg="white"
            p={4}
            borderRadius="lg"
            border="1px solid"
            borderColor="gray.200"
          >
            <Text fontWeight="semibold" mb={2}>
              Selected section
            </Text>

            <Text color="gray.600">
              {selected?.name ?? "Choose a section from the curriculum tree"}
            </Text>
          </Box>
        </Stack>

        <Stack gap={4}>
          <ConceptSearch
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
          />

          <ConceptList
            concepts={filtered}
            onAddConcept={(id) => changeAttachment(id, "ATTACH_CONCEPT")}
          />

          <AttachedConcepts
            Concepts={attached}
            onRemoveConcept={(id) =>
              changeAttachment(id, "REMOVE_CONCEPT")
            }
          />

          <Button
            colorPalette="blue"
            onClick={saveChanges}
            loading={saving}
            disabled={!selected}
          >
            Save Changes
          </Button>
        </Stack>
      </SimpleGrid>
    </Stack>
  );
}

export default ConceptLibrary;