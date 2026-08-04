const express = require("express");
const User = require("../model/schema");
const {generateToken, verifyToken} = require("../middleware/auth");

const router = express.Router();

router.post("/signup", async (req,res)=>{
    try {
        const {username, password} = req.body;
        const isExistingUser = await User.findOne({username});

        if(isExistingUser){
            return res.status(400).json({error: "User is already existing"});
        }

        const user = new User({
            username,
            password
        });

        await user.save();

        const token = generateToken(user);

        res.cookie("token", token, {httpOnly: true, maxAge: 60*60*1000});

        return res.status(201).json({
            message: "User Sucessfully registered", 
            token
        });

    } catch (error) {
        console.error("Signup error:", error);
        res.status(500).json({
            error: `Internal Server Error!!\n`
        });
    }
});

router.post("/login", async(req, res)=>{
    try {
        const {username, password} = req.body;
        const user = await User.findOne({username});
        if(!user){
            return res.status(404).json({error: `User not existing`});
        }

        const valid = await user.comparePassword(password);
        if(!valid){
            return res.status(404).json({error: `User or password is incorrect`});

        }

        const token = generateToken(user);

        res.cookie("token", token, { httpOnly: true, maxAge: 60 * 60 * 1000 });
        
        res.json({
            message: "User Successfully logged in",
            token
        })

    } catch (error) {
        console.error("Login error:", error);
        res.status(500).json({
            error:`Internal Server Error!!\n`
        });
    }
})

module.exports = router;