import { useEffect } from "react";
import tracker from "../utils/tracker";

export default function TextBlock({ module, courseId }) {
  useEffect(() => {
    tracker.log("content_view", {
      component: "text_module",
      eventContext: module.eventContext || module.title,
      description: `Viewed "${module.title}"`,
      courseId,
      courseModuleId: module.id,
    });
  }, [module.id]);

  return (
    <article className="text-block">
      <p>{module.content}</p>
    </article>
  );
}