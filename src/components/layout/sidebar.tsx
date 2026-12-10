
import {
  Box,
  Button,
  Flex,
  Heading,
  Stack,
  Text,
} from "@chakra-ui/react";

import { NavLink, Outlet, useLocation } from "react-router-dom";

const links = [
  { to: "/", label: "Dashboard" },
  { to: "/courses", label: "Courses" },
  { to: "/conceptlibrary", label: "Concept Library" },
];

function Sidebar() {
  const location = useLocation();

  return (
    <Flex h="100vh" bg="#F8F8FA" overflow="hidden">
      {/* Fixed Sidebar */}
      <Box
        as="aside"
        position="fixed"
        top="0"
        left="0"
        w="260px"
        h="100vh"
        bg="white"
        borderRight="1px solid"
        borderColor="gray.200"
        zIndex="100"
        display="flex"
        flexDirection="column"
      >
        {/* Brand Header */}
        <Box
          mx={4}
          mt={4}
          mb={8}
          p={4}
          bg="#F0ECF8"
          border="1px solid"
          borderColor="#E4DDF0"
          borderRadius="xl"
        >
          <Heading size="md" color="#51436B">
            Curriculum Builder
          </Heading>

          <Text color="#827394" fontSize="sm" mt={2}>
            Learning workspace
          </Text>
        </Box>

        {/* Navigation */}
        <Box px={4} flex="1">
          <Text
            fontSize="xs"
            fontWeight="semibold"
            color="gray.400"
            letterSpacing="wide"
            px={3}
            mb={3}
          >
            WORKSPACE
          </Text>

          <Stack gap={2}>
            {links.map((link) => {
              const active =
                link.to === "/"
                  ? location.pathname === "/"
                  : location.pathname.startsWith(link.to);

              return (
                <Button
                  key={link.to}
                  asChild
                  justifyContent="flex-start"
                  variant="plain"
                  h="44px"
                  px={4}
                  borderRadius="lg"
                  fontWeight={active ? "semibold" : "medium"}
                  color={active ? "#51436B" : "gray.600"}
                  bg={active ? "#EEE9F7" : "transparent"}
                  borderLeft={
                    active
                      ? "3px solid #9B87BC"
                      : "3px solid transparent"
                  }
                  _hover={{
                    bg: active ? "#EEE9F7" : "#F5F4F7",
                    color: "#51436B",
                  }}
                >
                  <NavLink to={link.to}>
                    {link.label}
                  </NavLink>
                </Button>
              );
            })}
          </Stack>
        </Box>

        {/* Bottom area intentionally left blank */}
      </Box>

      {/* Main Content */}
      <Box
        as="main"
        ml="260px"
        flex="1"
        minW="0"
        h="100vh"
        p={{ base: 4, md: 8 }}
        overflowY="auto"
        bg="#F8F8FA"
      >
        <Outlet />
      </Box>
    </Flex>
  );
}

export default Sidebar;
