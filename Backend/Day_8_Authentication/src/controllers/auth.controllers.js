const UserModel = require("../models/user.model");

// use to generate token
const jwt = require("jsonwebtoken");

// use to hash password
const bcrypt = require("bcrypt");

// authentication
let registerController = async (req, res) => {

    try {

        // we take data
        let { name, email, password, mobile } = req.body ?? {};

        // validation - checking data
        if (!email || !password || !mobile) {
            return res.status(400).json({
                message: "Email, password and mobile are required",
            });
        }

        // converting email into lowercase and removing extra spaces
        email = email.trim().toLowerCase();

        // validation - checking user
        // (if the user already registered then we dont have to register it again)
        let isExisted = await UserModel.findOne({
            email,
        });

        // checking data if it already exists .. validation
        if (isExisted) {
            return res.status(409).json({
                message: "Email is already registered",
            });
        }

        // password ko hash krna before storing it in database
        // we use bcrypt, write -> npm install bcrypt
        let hashedPassword = await bcrypt.hash(password, 10);

        // then new user ko register krna (taking new data)
        let newUser = await UserModel.create({
            name,
            email,
            password: hashedPassword,
            mobile,
        });

        // now token bnana after registration
        // we use jwt, write -> npm install jsonwebtoken
        // jwt data ko sign krega and token bnadega
        // JWT signs the data, it does not encrypt it

        let token = jwt.sign(
            { id: newUser._id },
            process.env.JWT_SECRET,
            {
                expiresIn: "1h",
            }
        );

        // sending generated token to the client through cookie
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 60 * 60 * 1000,
        });

        // sending success response
        // password ko response me nahi bhejna for security
        return res.status(201).json({
            message: "User created successfully",
            user: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email,
                mobile: newUser.mobile,
            },
        });

    } catch (error) {

        // checking duplicate email error
        if (error.code === 11000) {
            return res.status(409).json({
                message: "Email is already registered",
            });
        }

        // checking mongoose validation error
        if (error.name === "ValidationError") {
            return res.status(400).json({
                message: error.message,
            });
        }

        // handling internal server error
        return res.status(500).json({
            message: "Internal server error",
        });
    }
};

module.exports = {
    registerController,
};