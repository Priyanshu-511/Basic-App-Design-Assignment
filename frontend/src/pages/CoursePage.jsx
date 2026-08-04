import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getCourse } from "../data/courses";
import TextBlock from "../components/TextBlock";
import VideoBlock from "../components/VideoBlock";
import QuizBlock from "../components/QuizBlock";
import tracker from "../utils/tracker";

export default function CoursePage() {
  const { courseId } = useParams();
  const course = getCourse(courseId);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!course) return;
    tracker.log("page_view", {
      component: "course_page",
      eventContext: `Course: ${course.title}`,
      description: `Opened course "${course.title}"`,
      courseId: course.id,
    });
  }, [course]);

  if (!course) {
    return (
      <div className="page">
        <p>Course not found.</p>
        <Link to="/dashboard">Back to dashboard</Link>
      </div>
    );
  }

  const activeModule = course.modules[activeIndex];

  function selectModule(index) {
    setActiveIndex(index);
    tracker.log("module_select", {
      component: "course_nav",
      eventContext: course.modules[index].eventContext || course.modules[index].title,
      description: `Selected module "${course.modules[index].title}"`,
      courseId: course.id,
      courseModuleId: course.modules[index].id,
    });
  }

  return (
    <div className="page course-page">
      <Link to="/dashboard" className="course-page__back">
        &larr; All courses
      </Link>
      <h1>{course.title}</h1>

      <div className="course-page__layout">
        <nav className="module-grid">
          {course.modules.map((m, i) => (
            <button
              key={m.id}
              className={`module-card module-card--${m.type} ${
                i === activeIndex ? "module-card--active" : ""
              }`}
              onClick={() => selectModule(i)}
            >
              <span className="module-card__type">{m.type}</span>
              <span className="module-card__title">{m.title}</span>
            </button>
          ))}
        </nav>

        <div className="course-page__content">
          <h2>{activeModule.title}</h2>
          {activeModule.type === "text" && (
            <TextBlock module={activeModule} courseId={course.id} />
          )}
          {activeModule.type === "video" && (
            <VideoBlock module={activeModule} courseId={course.id} />
          )}
          {activeModule.type === "quiz" && (
            <QuizBlock module={activeModule} courseId={course.id} />
          )}
          {!["text", "video", "quiz"].includes(activeModule.type) && (
            <p className="text-block">{activeModule.description}</p>
          )}
        </div>
      </div>
    </div>
  );
}