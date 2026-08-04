const VITE_API = import.meta.env.VITE_API || "http://localhost:5000";

async function post(path, body) {
    const res = await fetch(`${VITE_API}${path}`, {
        method: "POST",
        credentials: "include",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(body)
    });
    const data = await res.json();
    if(!res.ok){
        throw new Error(data.error || "Request failed");
    }
    return data;
}

export default {baseUrl: VITE_API, post};