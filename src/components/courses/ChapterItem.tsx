import type { Chapter } from "../../types/course";


interface ChapterItemProps {
  chapter: Chapter;
}

function ChapterItem({ chapter }: ChapterItemProps) {
  return (
    <div className="chapter-item">
      <h3>{chapter.name}</h3>

      <p>{chapter.description}</p>

      
    </div>
  );
}

export default ChapterItem;