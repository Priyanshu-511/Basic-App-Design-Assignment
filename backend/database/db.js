require("dotenv").config();
const mongoose = require("mongoose");

const URI = process.env.MONGODB_URI;

const db = mongoose.connection;

mongoose.connect(URI)
    .then(()=>{
        console.log("Database is connected!!\n");
    })
    .catch((err)=>{
        console.log(`MongoDB got some error : ${err}`);
    });

module.exports = db;
