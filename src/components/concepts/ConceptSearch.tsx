import { Field, Input } from "@chakra-ui/react";
interface Props { searchTerm: string; onSearchChange: (value: string) => void; }
function ConceptSearch({ searchTerm, onSearchChange }: Props)
 { return(
     <Field.Root>
        <Field.Label>Search concepts</Field.Label>
        <Input value={searchTerm} onChange={e => onSearchChange(e.target.value)}
         placeholder="Search by concept title..." bg="white" /></Field.Root>); }
export default ConceptSearch;
