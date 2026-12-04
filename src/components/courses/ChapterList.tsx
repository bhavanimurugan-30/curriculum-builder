import type { Chapter } from "../../types/course";
import ChapterItem from "./ChapterItem";

interface ChapterListProps {
  chapters: Chapter[];
}

function ChapterList({ chapters }: ChapterListProps) {
  return (
    <div className="chapter-list">
      <h2>Chapters</h2>
      {chapters.map((chapter) => (
        <ChapterItem key={chapter.id} chapter={chapter} />
      ))}
    </div>
  );
}

export default ChapterList;