const mongoose = require("mongoose");

// creating schema - defining structure and rules of user data
let UserSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            trim: true,
        },

        email: {
            type: String,
            required: [true, "Email is required"],
            trim: true,

            // converting email into lowercase
            lowercase: true,

            // preventing duplicate emails using unique index
            unique: true,
        },

        password: {
            type: String,
            required: [true, "Password is required"],

            // password ko by default fetch nahi krna
            select: false,
        },

        mobile: {
            type: String,
            required: [true, "Mobile is required"],
            minLength: 10,
            maxLength: 10,

            // checking mobile number contains exactly 10 digits
            match: [/^[0-9]{10}$/, "Invalid mobile number"],
        },
    },
    {
        // automatically creates createdAt and updatedAt
        timestamps: true,
    }
);

// creating model with the help of schema
let UserModel = mongoose.model("User", UserSchema);

// exporting model to perform database operations
module.exports = UserModel;