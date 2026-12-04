
import type { Chapter } from "../../types/course";
import SectionList from "./SectionList";

interface ChapterItemProps {
  chapter: Chapter;
}

function ChapterItem({ chapter }: ChapterItemProps) {
  return (
    <div className="chapter-item">
      <h3>{chapter.name}</h3>

      <p>{chapter.description}</p>

      <SectionList sections={chapter.sections} />
    </div>
  );
}

export default ChapterItem;
