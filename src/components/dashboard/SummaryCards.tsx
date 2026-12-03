
import { sampleCourses } from "../../data/sampleData";

function SummaryCards() {
  const totalCourses = sampleCourses.length;

  const totalChapters = sampleCourses.reduce(
    (total, course) => total + course.chapters.length,
    0
  );

  const totalSections = sampleCourses.reduce(
    (total, course) =>
      total +
      course.chapters.reduce(
        (chapterTotal, chapter) =>
          chapterTotal + chapter.sections.length,
        0
      ),
    0
  );

  const totalConcepts = sampleCourses.reduce(
    (total, course) =>
      total +
      course.chapters.reduce(
        (chapterTotal, chapter) =>
          chapterTotal +
          chapter.sections.reduce(
            (sectionTotal, section) =>
              sectionTotal + section.conceptIds.length,
            0
          ),
        0
      ),
    0
  );

  return (
    <div className="summary-cards">
      <div>
        <h3>Total Courses</h3>
        <p>{totalCourses}</p>
      </div>

      <div>
        <h3>Total Chapters</h3>
        <p>{totalChapters}</p>
      </div>

      <div>
        <h3>Total Sections</h3>
        <p>{totalSections}</p>
      </div>

      <div>
        <h3>Total Concepts</h3>
        <p>{totalConcepts}</p>
      </div>
    </div>
  );
}

export default SummaryCards;
