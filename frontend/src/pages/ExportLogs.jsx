import { useState } from "react";
import client from "../api/client";

export default function ExportLogs() {
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState(null);

  async function handleDownload() {
    setBusy(true);
    setStatus(null);

    try {
      const res = await fetch(`${client.baseUrl}/api/logs/export`, {
        credentials: "include",
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || `Export failed (${res.status})`);
      }

      const blob = await res.blob();
      const disposition = res.headers.get("Content-Disposition") || "";
      const match = disposition.match(/filename="(.+)"/);
      const filename = match ? match[1] : `clickstream-logs-${Date.now()}.csv`;

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);

      setStatus({ type: "success", message: `Downloaded ${filename}` });
    } catch (err) {
      setStatus({ type: "error", message: err.message });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="page">
      <h1>Download clickstream logs</h1>

      <div className="export-layout">
        <aside className="export-info">
          <h2>What's in the file</h2>
          <ul>
            <li>Timestamp for every recorded event</li>
            <li>Event type — page view, click, video action, quiz submit, and more</li>
            <li>Course and module context for each event</li>
            <li>A short description of what happened</li>
          </ul>
          <p className="export-info__note">
            The CSV opens directly in Excel, Google Sheets, or any spreadsheet tool.
          </p>
        </aside>

        <div className="export-card">
          <p>Export every stored activity log as a CSV file.</p>

          <button className="btn btn--primary" onClick={handleDownload} disabled={busy}>
            {busy ? "Preparing download..." : "Download CSV"}
          </button>

          {status && (
            <p className={status.type === "error" ? "auth-card__error" : "quiz-block__result"}>
              {status.message}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}