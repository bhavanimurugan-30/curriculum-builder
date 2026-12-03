
import { sampleCourse } from "../../data/sample";

function CourseList() {
  return (
    <div>
      <h2>All Courses</h2>

      {sampleCourse.map((course) => (
        <div key={course.id}>
          <h3>{course.title}</h3>
          <p>{course.description}</p>
          <p>Difficulty: {course.difficultyLevel}</p>
          <button>Edit</button>
          <button>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default CourseList;
