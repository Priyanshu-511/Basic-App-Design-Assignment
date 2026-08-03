const express = require("express");

const {importLogs} = require("../utils/logImport");
const ClickStream = require("../model/clickStream");

const router = express.Router();

router.post("/import", async(req, res)=>{
    try {
        const {rawRows} = req.body;
        await importLogs(rawRows);
        res.status(201).json({message: "Logs import successfully!!\n"});
    } catch (error) {
        res.status(500).json({error: `An error occured while importing logs that is ${error}`});
    }
});

module.exports = router;