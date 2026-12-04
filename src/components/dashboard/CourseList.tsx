import { sampleCourse } from "../../data/sample";

function CourseList() {
  return (
    <div className="course-list">
      <h2>Recent Courses</h2>

      {sampleCourse.map((course) => (
        <div className="course-card" key={course.id}>
          <h3>{course.title}</h3>

          <p>{course.description}</p>

          <p>Difficulty: {course.difficultyLevel}</p>

          <p>Chapters: {course.chapters.length}</p>
        </div>
      ))}
    </div>
  );
}

export default CourseList;