import { useEffect } from "react";
import tracker from "../utils/tracker";
function getYouTubeId(url) {
  if (!url) return null;
  let parsed;
  try {
    parsed = new URL(url);
  } catch {
    return null;
  }

  const host = parsed.hostname.replace(/^www\./, "");

  if (host === "youtu.be") {
    return parsed.pathname.slice(1) || null;
  }

  if (host === "youtube.com" || host === "m.youtube.com") {
    if (parsed.pathname === "/watch") return parsed.searchParams.get("v");
    if (parsed.pathname.startsWith("/embed/")) return parsed.pathname.split("/embed/")[1];
    if (parsed.pathname.startsWith("/shorts/")) return parsed.pathname.split("/shorts/")[1];
  }

  return null;
}

export default function VideoBlock({ module, courseId }) {
  const youtubeId = getYouTubeId(module.src);

  function track(eventName) {
    tracker.log(eventName, {
      component: "video_module",
      eventContext: module.eventContext || module.title,
      description: `${eventName} on "${module.title}"`,
      courseId,
      courseModuleId: module.id,
    });
  }
  useEffect(() => {
    if (youtubeId) track("video_view");
  }, [module.id]);

  if (youtubeId) {
    return (
      <div className="video-block">
        <div className="video-block__frame">
          <iframe
            src={`https://www.youtube.com/embed/${youtubeId}`}
            title={module.title}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      </div>
    );
  }

  return (
    <div className="video-block">
      <video
        controls
        width="100%"
        src={module.src}
        onPlay={() => track("video_play")}
        onPause={() => track("video_pause")}
        onSeeked={() => track("video_seek")}
        onEnded={() => track("video_complete")}
      />
    </div>
  );
}