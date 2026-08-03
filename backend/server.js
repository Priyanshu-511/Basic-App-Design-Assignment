const express = require("express");
const db = require("./database/db");

require("dotenv").config();

const port = process.env.PORT;

const app = express();
app.use(express.json());



app.get('/',(req, res)=>{
    res.send("hello i am server\n");
})


app.listen(port, (err)=>{
    if(err){
        console.log("there is an error occured!!\n");
    }
    else{
        console.log(`server is running on http://localhost:${port}`)
    }
})