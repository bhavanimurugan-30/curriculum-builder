
import {
  Badge,
  Box,
  Button,
  Heading,
  HStack,
  Stack,
  Text,
} from "@chakra-ui/react";

import { useNavigate } from "react-router-dom";

import SummaryCards from "../components/dashboard/SummaryCards";
import CourseList from "../components/dashboard/CourseList";
import { useCourses } from "../queries/courseQueries";

function Dashboard() {
  const navigate = useNavigate();

  const {
    data: courses = [],
    isLoading,
    isError,
  } = useCourses();

  return (
    <Stack gap={8}>
      <HStack
        justify="space-between"
        align="center"
        flexWrap="wrap"
        gap={4}
      >
        <Box>
          <Heading size="2xl" color="gray.800">
            Dashboard
          </Heading>

          <Text color="gray.500" mt={2}>
            Welcome to your Course Curriculum Builder workspace.
          </Text>
        </Box>

        <Button
          colorPalette="blue"
          size="lg"
          borderRadius="lg"
          onClick={() => navigate("/courses")}
        >
          + Add Course
        </Button>
      </HStack>

      {isLoading ? (
        <Text color="gray.500">Loading dashboard...</Text>
      ) : isError ? (
        <Text color="red.500">Failed to load dashboard data.</Text>
      ) : (
        <>
          <SummaryCards />

          <Box>
            <HStack justify="space-between" mb={4}>
              <Box>
                <Heading size="lg" color="gray.800">
                  Recent Courses
                </Heading>

                <Text color="gray.500" fontSize="sm" mt={1}>
                  Overview of your created courses
                </Text>
              </Box>

              <Badge
                colorPalette="blue"
                px={3}
                py={1}
                borderRadius="full"
              >
                {courses.length} Courses
              </Badge>
            </HStack>

            <CourseList />
          </Box>
        </>
      )}
    </Stack>
  );
}

export default Dashboard;
