const express = require("express");

// importing registerController
const { registerController } = require("../controllers/auth.controllers");

// creating router
const router = express.Router();

// registration route
router.post("/register", registerController);

// exporting router
module.exports = router;