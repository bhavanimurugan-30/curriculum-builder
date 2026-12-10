
import {
  Badge,
  Box,
  Button,
  Card,
  Heading,
  HStack,
  Stack,
  Text,
} from "@chakra-ui/react";

import { useNavigate } from "react-router-dom";
import { useAppSelector } from "../store/hooks";

import SummaryCards from "../components/dashboard/SummaryCards";
import CourseList from "../components/dashboard/CourseList";

function Dashboard() {
  const navigate = useNavigate();

  const courses = useAppSelector(
    (state) => state.course.courses
  );

  return (
    <Stack gap={8}>
      {/* Dashboard Header */}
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

      {/* Summary Cards */}
      <SummaryCards />

      {/* Recent Courses */}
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

          <Badge colorPalette="blue" px={3} py={1} borderRadius="full">
            {courses.length} Courses
          </Badge>
        </HStack>

        <CourseList />
      </Box>
    </Stack>
  );
}

export default Dashboard;
