// const dotenv =  require("dotenv");
// dotenv.config();

// or we can write in this way also
require("dotenv").config();

const app = require("./src/app");
const connectDB = require("./src/config/database");

connectDB();

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});