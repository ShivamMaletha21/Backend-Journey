// loading environment variables from .env file
require("dotenv").config();

// importing express application
const app = require("./src/app");

// importing database connection function
const connectDB = require("./src/config/database");

// defining port
const port = process.env.PORT || 4000;

// function to start the server
const startServer = async () => {

    // waiting for MongoDB to connect
    await connectDB();

    // starting express server after database connection
    app.listen(port, () => {
        console.log(`Server is running on port ${port}`);
    });
};

// calling the function
startServer();