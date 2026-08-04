const ClickStream = require("../model/clickStream");

function parseLogTime(str) {
    if (str.includes(", ")) {
        const [datePart, timePart] = str.split(", ");
        const [day, month, year] = datePart.split("/").map(Number);
        const [h, m, s] = timePart.split(":").map(Number);
        return new Date(2000 + year, month - 1, day, h, m, s);
    }

    const parsed = new Date(str);
    if (isNaN(parsed.getTime())) {
        throw new Error(`Unrecognized log time format: ${str}`);
    }
    return parsed;
}

function disambiguateTimestamps(rows) {
    const chronological = [...rows].reverse();
    const seen = new Map();

    for (const row of chronological) {
        const base = parseLogTime(row.time);
        const key = base.getTime();
        const nextMs = seen.get(key) ?? 0;
        seen.set(key, nextMs + 1);
        row.time = new Date(key + nextMs);
    }

    return chronological;
}

async function importLogs(rawRows) {
    const disambiguated = disambiguateTimestamps(rawRows);
    await ClickStream.insertMany(disambiguated, { ordered: false });
}

module.exports = { importLogs, parseLogTime, disambiguateTimestamps };