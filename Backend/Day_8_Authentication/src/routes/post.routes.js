const express = require("express");
const jwt = require("jsonwebtoken");
const UserModel = require("../models/user.model");

const router = express.Router();

router.get("/",

    // Authentication middleware
    async (req, res, next) => {

        try {

            // Step 1 -> Get token from cookies
            let token = req.cookies?.token;

            // Step 2 -> Check if token exists
            if (!token) {
                return res.status(401).json({
                    message: "Token not found",
                });
            }

            // Step 3 -> Verify the JWT token
            let decode = jwt.verify(
                token,
                process.env.JWT_SECRET
            );

            console.log("decode ->", decode);

            // Step 4 -> Find user using decoded ID
            let user = await UserModel.findById(decode.id)
                .select("-password");

            // Step 5 -> Check if user exists
            if (!user) {
                return res.status(401).json({
                    message: "Unauthorized user",
                });
            }

            // Step 6 -> Store authenticated user in req
            req.user = user;

            // Step 7 -> Move to the next function
            next();

        } catch (error) {

            // Handling invalid or expired token
            if (
                error.name === "JsonWebTokenError" ||
                error.name === "TokenExpiredError"
            ) {
                return res.status(401).json({
                    message: "Invalid or expired token",
                });
            }

            // Handling internal server error
            return res.status(500).json({
                message: "Internal server error",
            });
        }
    },

    // Route handler (runs after successful authentication)
    (req, res) => {

        return res.status(200).json({
            message: "OK, I am running my own server",
            user: req.user,
        });
    }
);

module.exports = router;