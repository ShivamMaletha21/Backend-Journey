// It creates express application and registers middleware/routes

const express = require("express");

const app = express();

// middleware
app.use (express.json());

// test routes
app.get("/",(req,res)=>{
    res.status (200).json ({
        message: "Task Management API is running",
    });
});

module.exports = app;