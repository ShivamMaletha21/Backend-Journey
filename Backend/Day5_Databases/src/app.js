const express = require("express");
const UserModel = require("./models/user.model"); // Use your actual model path

const app = express();

app.use(express.json());

app.post("/create-user", async (req, res) => {
    try {
        const { name, email, mobile, password } = req.body ?? {};

        if (!name || !email || !mobile || !password) {
            return res.status(400).json({
                message: "All fields are required",
            });
        }

        const newUser = await UserModel.create({
            name,
            email,
            mobile,
            password,
        });

        return res.status(201).json({
            message: "User created successfully",
            user: {
                _id: newUser._id,
                name: newUser.name,
                email: newUser.email,
                mobile: newUser.mobile,
            },
        });
    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Internal server error",
        });
    }
});

//read (it shows all data)
app.get("/users", async (req, res) => {
    try {
        const users = await UserModel.find().select("-password");

        return res.status(200).json({
            message: "Users fetched successfully",
            users,
        });
    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Internal server error",
        });
    }
});

// show only the data which i say , eg find by id
app.get("/users/:id", async (req, res) => {
    try {
        const { id } = req.params;

        if (!/^[a-f0-9]{24}$/i.test(id)) {
            return res.status(400).json({
                message: "Invalid user ID",
            });
        }

        const user = await UserModel.findById(id).select("-password");

        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }

        return res.status(200).json({
            message: "User fetched successfully",
            user,
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "Internal server error",
        });
    }
});

module.exports = app;