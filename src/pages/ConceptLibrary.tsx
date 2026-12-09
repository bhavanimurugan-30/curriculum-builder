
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

import { updateCourse } from "../services/courseServices";

import { useAppDispatch, useAppSelector } from "../store/hooks";
import {
  attachConcept,
  removeConcept,
} from "../store/courseslice";

import CurriculumTree from "../components/concepts/CurriculumTree";
import ConceptSearch from "../components/concepts/ConceptSearch";
import ConceptList from "../components/concepts/ConceptList";
import AttachedConcepts from "../components/concepts/AttachedConcept";

function ConceptLibrary() {
  const dispatch = useAppDispatch();

  // Get data from Redux store
  const courses = useAppSelector((state) => state.course.courses);
  const concepts = useAppSelector((state) => state.course.concepts);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSectionId, setSelectedSectionId] = useState("section-1");
  const [saving, setSaving] = useState(false);

  const [saveMessage, setSaveMessage] = useState("");
  const [saveStatus, setSaveStatus] = useState<"success" | "error">(
    "success"
  );

  // Search concepts
  const filtered = concepts.filter((concept) =>
    concept.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Find selected section
  const selected = courses
    .flatMap((course) => course.chapters)
    .flatMap((chapter) => chapter.sections)
    .find((section) => section.id === selectedSectionId);

  // Find concepts attached to selected section
  const attached = concepts.filter((concept) =>
    selected?.conceptIds.includes(concept.id)
  );

  // Find the course and chapter containing the selected section
  function getSelectedCourse() {
    return courses.find((course) =>
      course.chapters.some((chapter) =>
        chapter.sections.some(
          (section) => section.id === selectedSectionId
        )
      )
    );
  }

  function getSelectedChapterId() {
    const course = getSelectedCourse();

    return course?.chapters.find((chapter) =>
      chapter.sections.some(
        (section) => section.id === selectedSectionId
      )
    )?.id;
  }

  // Attach or remove a concept
  function changeAttachment(
    conceptId: string,
    type: "attach" | "remove"
  ) {
    const course = getSelectedCourse();
    const chapterId = getSelectedChapterId();

    if (!course || !chapterId) return;

    const payload = {
      courseId: course.id,
      chapterId,
      sectionId: selectedSectionId,
      conceptId,
    };

    if (type === "attach") {
      dispatch(attachConcept(payload));
    } else {
      dispatch(removeConcept(payload));
    }

    setSaveMessage("");
  }

  // Save updated course to JSON Server
  async function saveChanges() {
    const course = getSelectedCourse();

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
        "Could not save changes. Check that JSON Server is running."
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
              {selected?.name ??
                "Choose a section from the curriculum tree"}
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
            onAddConcept={(id) => changeAttachment(id, "attach")}
          />

          <AttachedConcepts
            Concepts={attached}
            onRemoveConcept={(id) => changeAttachment(id, "remove")}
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
