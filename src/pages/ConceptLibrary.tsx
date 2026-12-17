
import { useEffect, useState } from "react";

import {
  Alert,
  Box,
  Button,
  Heading,
  SimpleGrid,
  Stack,
  Text,
  HStack,
  Card,
  Badge,
} from "@chakra-ui/react";

import { useCourses, useUpdateCourse } from "../queries/courseQueries";
import { useConcepts } from "../queries/conceptQueries";

import type { Course } from "../types/course";

import CurriculumTree from "../components/concepts/CurriculumTree";
import ConceptSearch from "../components/concepts/ConceptSearch";
import ConceptList from "../components/concepts/ConceptList";
import AttachedConcepts from "../components/concepts/AttachedConcept";

function ConceptLibrary() {
  // Fetch courses using React Query
  const {
    data: courses = [],
    isLoading: coursesLoading,
    isError: coursesError,
  } = useCourses();

  // Fetch concepts using React Query
  const {
    data: concepts = [],
    isLoading: conceptsLoading,
    isError: conceptsError,
  } = useConcepts();

  // Update course mutation
  const updateMutation = useUpdateCourse();

  const [searchTerm, setSearchTerm] = useState("");

  const [selectedSectionId, setSelectedSectionId] =
    useState("section-1");

  // Local state for unsaved concept attachments
  const [draftConceptIds, setDraftConceptIds] = useState<string[]>([]);

  const [saveMessage, setSaveMessage] = useState("");
  const [saveStatus, setSaveStatus] = useState<
    "success" | "error"
  >("success");

  const saving = updateMutation.isPending;

  // Find selected section
  const selected = courses
    .flatMap((course) => course.chapters)
    .flatMap((chapter) => chapter.sections)
    .find((section) => section.id === selectedSectionId);

  // Sync draft attachments when section or server data changes
  useEffect(() => {
    setDraftConceptIds(selected?.conceptIds ?? []);
  }, [selectedSectionId, courses]);

  // Search concepts
  const filtered = concepts.filter((concept) =>
    concept.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  // Find attached concepts using local draft state
  const attached = concepts.filter((concept) =>
    draftConceptIds.includes(concept.id)
  );

  // Find selected course
  function getSelectedCourse() {
    return courses.find((course) =>
      course.chapters.some((chapter) =>
        chapter.sections.some(
          (section) => section.id === selectedSectionId
        )
      )
    );
  }

  // Attach or remove concept locally
  function changeAttachment(
    conceptId: string,
    type: "attach" | "remove"
  ) {
    if (!selected) return;

    setDraftConceptIds((previous) => {
      if (type === "attach") {
        if (previous.includes(conceptId)) {
          return previous;
        }

        return [...previous, conceptId];
      }

      return previous.filter((id) => id !== conceptId);
    });

    setSaveMessage("");
  }

  // Save changes using React Query
  async function saveChanges() {
    const course = getSelectedCourse();

    if (!course || !selected) return;

    setSaveMessage("");

    // Create updated course with modified concept IDs
    const updatedCourse: Course = {
      ...course,

      chapters: course.chapters.map((chapter) => ({
        ...chapter,

        sections: chapter.sections.map((section) =>
          section.id === selectedSectionId
            ? {
                ...section,
                conceptIds: draftConceptIds,
              }
            : section
        ),
      })),
    };

    try {
      await updateMutation.mutateAsync(updatedCourse);

      setSaveStatus("success");
      setSaveMessage(
        "Concept attachments saved successfully."
      );
    } catch (error) {
      console.error("Concept save error:", error);

      setSaveStatus("error");
      setSaveMessage(
        error instanceof Error
          ? error.message
          : "Could not save concept attachments. Please check the backend server."
      );
    }
  }

  if (coursesLoading || conceptsLoading) {
    return (
      <Stack gap={3}>
        <Heading size="2xl">Concept Library</Heading>
        <Text color="gray.500">
          Loading courses and concepts...
        </Text>
      </Stack>
    );
  }

  return (
    <Stack gap={6}>
      {/* Page Header */}
      <Box>
        <Heading size="2xl" color="gray.800">
          Concept Library
        </Heading>

        <Text color="gray.600" mt={2}>
          Browse reusable concepts and attach them to curriculum sections.
        </Text>
      </Box>

      {/* Fetch Error */}
      {(coursesError || conceptsError) && (
        <Alert.Root status="error" borderRadius="lg">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Description>
              Could not load courses or concepts. Please check the backend.
            </Alert.Description>
          </Alert.Content>
        </Alert.Root>
      )}

      {/* Summary Cards */}
      <SimpleGrid columns={{ base: 1, sm: 3 }} gap={4}>
        <Card.Root
          bg="#EAF7F3"
          border="1px solid"
          borderColor="#CDE9DF"
          borderRadius="xl"
          shadow="sm"
        >
          <Card.Body>
            <Text color="gray.600" fontSize="sm">
              Total Courses
            </Text>

            <Heading size="2xl" color="gray.800" mt={1}>
              {courses.length}
            </Heading>

            <Text color="gray.600" fontSize="xs" mt={1}>
              Available courses
            </Text>
          </Card.Body>
        </Card.Root>

        <Card.Root
          bg="#F2EDFA"
          border="1px solid"
          borderColor="#E2D5F2"
          borderRadius="xl"
          shadow="sm"
        >
          <Card.Body>
            <Text color="gray.600" fontSize="sm">
              Available Concepts
            </Text>

            <Heading size="2xl" color="gray.800" mt={1}>
              {concepts.length}
            </Heading>

            <Text color="gray.600" fontSize="xs" mt={1}>
              Reusable learning concepts
            </Text>
          </Card.Body>
        </Card.Root>

        <Card.Root
          bg="#FCEFF2"
          border="1px solid"
          borderColor="#F3D9E0"
          borderRadius="xl"
          shadow="sm"
        >
          <Card.Body>
            <Text color="gray.600" fontSize="sm">
              Attached Concepts
            </Text>

            <Heading size="2xl" color="gray.800" mt={1}>
              {attached.length}
            </Heading>

            <Text color="gray.600" fontSize="xs" mt={1}>
              In selected section
            </Text>
          </Card.Body>
        </Card.Root>
      </SimpleGrid>

      {/* Save Message */}
      {saveMessage && (
        <Alert.Root
          status={saveStatus}
          borderRadius="lg"
        >
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Description>
              {saveMessage}
            </Alert.Description>
          </Alert.Content>
        </Alert.Root>
      )}

      {/* Main Content */}
      <SimpleGrid
        columns={{ base: 1, xl: 2 }}
        gap={5}
        alignItems="start"
      >
        {/* Left Side - Curriculum */}
        <Stack gap={4}>
          <Card.Root
            bg="white"
            border="1px solid"
            borderColor="gray.200"
            borderRadius="xl"
            shadow="sm"
          >
            <Card.Header pb={2}>
              <HStack justify="space-between">
                <Box>
                  <Heading size="md" color="gray.800">
                    Curriculum Structure
                  </Heading>

                  <Text color="gray.500" fontSize="sm" mt={1}>
                    Select a section to manage its concepts.
                  </Text>
                </Box>

                <Badge colorPalette="green" variant="subtle">
                  Courses
                </Badge>
              </HStack>
            </Card.Header>

            <Card.Body>
              <CurriculumTree
                selectedSectionId={selectedSectionId}
                onSelectSection={(id) => {
                  setSelectedSectionId(id);
                  setSaveMessage("");
                }}
              />
            </Card.Body>
          </Card.Root>

          {/* Selected Section */}
          <Card.Root
            bg="#F2EDFA"
            border="1px solid"
            borderColor="#E2D5F2"
            borderRadius="xl"
            shadow="sm"
          >
            <Card.Body>
              <HStack justify="space-between" mb={2}>
                <Text
                  fontWeight="semibold"
                  color="gray.700"
                >
                  Selected Section
                </Text>

                <Badge colorPalette="purple" variant="subtle">
                  Active
                </Badge>
              </HStack>

              <Heading size="md" color="gray.800">
                {selected?.name ?? "No section selected"}
              </Heading>

              <Text color="gray.600" fontSize="sm" mt={2}>
                {selected
                  ? "Manage the concepts attached to this section."
                  : "Choose a section from the curriculum structure."}
              </Text>
            </Card.Body>
          </Card.Root>
        </Stack>

        {/* Right Side - Concepts */}
        <Stack gap={4}>
          {/* Search */}
          <Card.Root
            bg="white"
            border="1px solid"
            borderColor="gray.200"
            borderRadius="xl"
            shadow="sm"
          >
            <Card.Body gap={2}>
              <Heading size="md" color="gray.800">
                Find Concepts
              </Heading>

              <Text color="gray.500" fontSize="sm">
                Search and discover reusable concepts.
              </Text>

              <ConceptSearch
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
              />
            </Card.Body>
          </Card.Root>

          {/* Available Concepts */}
          <Card.Root
            bg="#EAF7F3"
            border="1px solid"
            borderColor="#CDE9DF"
            borderRadius="xl"
            shadow="sm"
          >
            <Card.Header pb={2}>
              <HStack justify="space-between">
                <Heading size="md" color="gray.800">
                  Available Concepts
                </Heading>

                <Badge colorPalette="green">
                  {filtered.length}
                </Badge>
              </HStack>
            </Card.Header>

            <Card.Body>
              <ConceptList
                concepts={filtered}
                onAddConcept={(id) =>
                  changeAttachment(id, "attach")
                }
              />
            </Card.Body>
          </Card.Root>

          {/* Attached Concepts */}
          <Card.Root
            bg="#EEF3FA"
            border="1px solid"
            borderColor="#D6E1F0"
            borderRadius="xl"
            shadow="sm"
          >
            <Card.Header pb={2}>
              <HStack justify="space-between">
                <Heading size="md" color="gray.800">
                  Attached Concepts
                </Heading>

                <Badge colorPalette="blue">
                  {attached.length}
                </Badge>
              </HStack>
            </Card.Header>

            <Card.Body>
              <AttachedConcepts
                Concepts={attached}
                onRemoveConcept={(id) =>
                  changeAttachment(id, "remove")
                }
              />
            </Card.Body>
          </Card.Root>

          {/* Save Button */}
          <Button
            colorPalette="green"
            size="lg"
            borderRadius="lg"
            onClick={saveChanges}
            loading={saving}
            disabled={!selected || saving}
          >
            Save Changes
          </Button>
        </Stack>
      </SimpleGrid>
    </Stack>
  );
}

export default ConceptLibrary;
