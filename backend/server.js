const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");

const db = require("./database/db");
const authRoutes = require("./routes/authRoutes");
const logRoutes = require("./routes/log");


require("dotenv").config();

const port = process.env.PORT;

const app = express();

app.set("trust proxy", true);

app.use(cors({
    origin: process.env.CLIENT_ORIGIN || "http://localhost:5713",
    credentials: true,
}))

app.use(express.json());
app.use(cookieParser())

app.use("/api/auth", authRoutes);
app.use("/api/logs", logRoutes);

app.get('/', (req, res)=>{
    res.send("hello i am server\n");
})

app.get('/health', (req, res)=>{
    const dbState = db.readyState === 1 ? "connected" : "disconnected";
    res.status(200).json({
        status: "ok",
        db: dbState
    });
})


app.listen(port, (err)=>{
    if(err){
        console.log("there is an error occured!!\n");
    }
    else{
        console.log(`server is running on http://localhost:${port}`)
    }
})