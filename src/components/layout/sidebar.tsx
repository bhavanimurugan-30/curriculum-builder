import { Box, Flex, Heading, Stack, Text, Button } from "@chakra-ui/react";
import { NavLink, Outlet, useLocation } from "react-router-dom";

const links = [
  { to: "/", label: "Dashboard" },
  { to: "/courses", label: "Courses" },
  { to: "/coursebuilder", label: "Course Builder" },
  { to: "/conceptlibrary", label: "Concept Library" },
];

function Sidebar() {
  const location = useLocation();
  return (
    <Flex minH="100vh" bg="gray.50" direction={{ base: "column", md: "row" }}>
      <Box as="aside" w={{ base: "100%", md: "260px" }} bg="gray.900" color="white" p={5}>
        <Heading size="lg" mb={2}>Curriculum Builder</Heading>
        <Text color="gray.400" fontSize="sm" mb={8}>Learning workspace</Text>
        <Stack gap={2}>
          {links.map((link) => {
            const active = location.pathname === link.to;
            return <Button key={link.to} asChild justifyContent="flex-start" variant="plain" color={active ? "white" : "gray.300"} bg={active ? "blue.600" : "transparent"} _hover={{ bg: active ? "blue.600" : "gray.800" }}>
              <NavLink to={link.to}>{link.label}</NavLink>
            </Button>;
          })}
        </Stack>
      </Box>
      <Box as="main" flex="1" minW="0" p={{ base: 4, md: 8 }}>
        <Outlet />
      </Box>
    </Flex>
  );
}
export default Sidebar;
