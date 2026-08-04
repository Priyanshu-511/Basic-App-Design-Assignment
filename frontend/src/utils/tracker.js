import client from "../api/client";

let queue = [];
let userId = null;

function setUser(id){
    userId = id;
}

function log(eventName, { component, description, eventContext = "system", courseId = null, courseModuleId = null } = {}) {
  queue.push({
    time: new Date().toISOString(),
    eventContext,
    component: component || "app",
    eventName,
    description: description || eventName,
    origin: "web",
    userId,
    courseId,
    courseModuleId,
  });
}

async function flush() {
  if (queue.length === 0) return;
  const rawRows = queue;
  queue = [];
  await client.post("/api/logs/import", { rawRows });
}

setInterval(flush, 5000);
window.addEventListener("beforeunload", flush);

export default { log, flush, setUser };
