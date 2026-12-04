
import type { Course } from "../../types/course";

interface CourseCardProps {
  course: Course;
}
function CourseCard({ course }: CourseCardProps) {
  return (
    <div className="course-card">
      <h3>{course.title}</h3>
      <p>{course.description}</p>
      <p>Difficulty: {course.difficultyLevel}</p>
      <p>Competency: {course.competency}</p>
      <button>Edit</button>
      <button>Delete</button>
    </div>
  );
}

export default CourseCard;
