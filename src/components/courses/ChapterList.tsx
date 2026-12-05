import { Heading, Stack } from "@chakra-ui/react";
import type { Chapter } from "../../types/course";
import ChapterItem from "./ChapterItem";
function ChapterList({ chapters }: { chapters: Chapter[] }) 
{ return <Stack gap={3}>
    <Heading size="lg">Chapters</Heading>
    {chapters.map(ch => <ChapterItem key={ch.id} 
    chapter={ch} />)}
    </Stack>; 
    }
export default ChapterList;
