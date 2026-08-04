const express = require("express");

const { importLogs } = require("../utils/logImport");
const ClickStream = require("../model/clickStream");

const router = express.Router();

router.post("/import", async(req, res)=>{
    try {
        const {rawRows} = req.body;
        const clientIp = (req.ip || "").replace(/^::ffff:/, "");

        const enrichedRows = rawRows.map((row) => ({
            ...row,
            ipAddress: row.ipAddress || clientIp || null,
        }));

        await importLogs(enrichedRows);
        res.status(201).json({message: "Logs import successfully!!\n"});
    } catch (error) {
        console.error("Log import error:", error);
        res.status(500).json({error: `An error occured while importing logs that is ${error}`});
    }
});

const CSV_COLUMNS = [
    "time",
    "eventContext",
    "component",
    "eventName",
    "description",
    "origin",
    "ipAddress",
    "userId",
    "courseId",
    "courseModuleId",
];

function escapeCsvField(value) {
    if (value === null || value === undefined) return "";
    const str = String(value);
    if (/[",\n]/.test(str)) {
        return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
}

function rowsToCsv(rows) {
    const header = CSV_COLUMNS.join(",");
    const lines = rows.map((row) =>
        CSV_COLUMNS.map((col) => {
            const value = col === "time" ? row.time?.toISOString() : row[col];
            return escapeCsvField(value);
        }).join(",")
    );
    return [header, ...lines].join("\n");
}

router.get("/export", async (req, res) => {
    try {
        const rows = await ClickStream.find({}).sort({ time: 1 }).lean();
        const csv = rowsToCsv(rows);

        const filename = `clickstream-logs-${new Date().toISOString().slice(0, 10)}.csv`;
        res.setHeader("Content-Type", "text/csv; charset=utf-8");
        res.setHeader("Content-Disposition", `attachment; filename="${filename}"`);
        res.status(200).send(csv);
    } catch (error) {
        console.error("Log export error:", error);
        res.status(500).json({ error: `An error occured while exporting logs that is ${error}` });
    }
});

module.exports = router;