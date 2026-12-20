const express = require("express");

// importing registerController
const { registerController,
    loginControllers
 } = require("../controllers/auth.controllers");

// creating router
const router = express.Router();


// registration route
router.post("/register", registerController);

// login route
router.post ("/login", loginControllers)

// exporting router
module.exports = router;