import { useEffect } from "react";
import { Link } from "react-router-dom";
import { courses } from "../data/courses";
import tracker from "../utils/tracker";

const DEFAULT_THEME = { key: "data", icon: "▤" };

function splitCode(title) {
  const match = title.match(/^([A-Za-z]+\s?\d+[-\d]*)\s+(.*)$/);
  if (!match) return { code: null, name: title };
  return { code: match[1], name: match[2] };
}

export default function Dashboard() {
  useEffect(() => {
    tracker.log("page_view", {
      component: "dashboard",
      eventContext: "navigation",
      description: "Viewed dashboard",
    });
  }, []);

  return (
    <div className="page">
      <h1>Your courses</h1>
      <div className="course-grid">
        {courses.map((course) => {
          const { code, name } = splitCode(course.title);
          const theme = course.theme || DEFAULT_THEME;
          return (
            <Link to={`/courses/${course.id}`} className="course-card" key={course.id}>
              <div className={`course-card__banner course-card__banner--${theme.key}`}>
                <span className="course-card__icon" aria-hidden="true">
                  {theme.icon}
                </span>
                <span className="course-card__modules">{course.modules.length} modules</span>
              </div>
              <div className="course-card__body">
                {code && <span className="course-card__code">{code}</span>}
                <h2>{name}</h2>
                <p>{course.description}</p>
                <span className="course-card__btn">View course</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}