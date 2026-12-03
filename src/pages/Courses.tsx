
import { sampleCourse, sampleConcepts } from "../data/sample";

function Courses() {
  return (
    <div className="courses-page">

      <div className="courses-page-header">
        <h1>Courses</h1>
        <p>Explore courses and their complete curriculum</p>
      </div>

      <div className="courses-list">

        {sampleCourse.map((course) => (
          <div className="course-card" key={course.id}>

            <div className="course-card-top">
              <h2>{course.title}</h2>
              <span className="difficulty-badge">
                {course.difficultyLevel}
              </span>
            </div>

            <p>{course.description}</p>

            <p>
              <strong>Competency:</strong> {course.competency}
            </p>

            <div className="curriculum-content">
              <h3>Course Curriculum</h3>

              {course.chapters.map((chapter) => (
                <div className="chapter-item" key={chapter.id}>

                  <h4>📖 {chapter.name}</h4>
                  <p>{chapter.description}</p>

                  {chapter.sections.map((section) => (
                    <div className="section-item" key={section.id}>

                      <h5>📁 {section.name}</h5>
                      <p>{section.description}</p>

                      <span className="duration">
                        Duration: {section.duration} hour(s)
                      </span>

                      <div className="concept-list">
                        <h6>Concepts</h6>

                        {section.conceptIds.map((id) => {
                          const concept = sampleConcepts.find(
                            (item) => item.id === id
                          );

                          if (!concept) return null;

                          return (
                            <div
                              className="concept-item"
                              key={concept.id}
                            >
                              <strong>{concept.title}</strong>
                              <p>{concept.description}</p>
                            </div>
                          );
                        })}
                      </div>

                    </div>
                  ))}

                </div>
              ))}
            </div>

          </div>
        ))}

      </div>
    </div>
  );
}

export default Courses;
