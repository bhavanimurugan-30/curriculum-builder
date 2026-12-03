import { sampleCourse } from "../data/sample";
import SummaryCards from "../components/dashboard/SummaryCards";

function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1>
      <p>Welcome to Course Curriculum Builder</p>

      <SummaryCards />

      <h2>Courses</h2>
      {sampleCourse.map((course) => (
        <div key={course.id}>
          <h3>{course.title}</h3>
          <p>{course.description}</p>
          <p>Difficulty: {course.difficultyLevel}</p>
        </div>
      ))}
    </div>
  );
}

export default Dashboard;