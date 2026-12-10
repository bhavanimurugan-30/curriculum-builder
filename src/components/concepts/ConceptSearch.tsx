
import { Input } from "@chakra-ui/react";

interface Props {
  searchTerm: string;
  onSearchChange: (value: string) => void;
}

function ConceptSearch({
  searchTerm,
  onSearchChange,
}: Props) {
  return (
    <Input
      value={searchTerm}
      onChange={(e) => onSearchChange(e.target.value)}
      placeholder="Search by concept title..."
      bg="white"
      border="1px solid"
      borderColor="gray.200"
      borderRadius="lg"
      _hover={{ borderColor: "gray.300" }}
      _focus={{
        borderColor: "blue.300",
        boxShadow: "0 0 0 1px #90CDF4",
      }}
    />
  );
}

export default ConceptSearch;
