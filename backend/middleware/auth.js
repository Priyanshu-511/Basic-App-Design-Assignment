const jwt = require("jsonwebtoken");
const User = require("../model/schema");

require("dotenv").config();

const secret_key = process.env.SECRET_KEY;

function generateToken(user){
    return jwt.sign(
        {
            id: user._id,
            username: User.username,
        },
        secret_key,
        {
            expiresIn: '1h',
        }
    );
}

function verifyToken(token){
    return jwt.verify(token, secret_key);
}

module.exports = {
    generateToken,
    verifyToken
}