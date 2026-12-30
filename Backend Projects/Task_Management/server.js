// it starts the backend server and connects the database

require("dotenv").config();

const app = require("./app");
const connectDB = require("./Config/database");

const PORT = process.env.PORT || 3000;

const startServer = async()=>{

    try {
        await connectDB();

            app.listen(PORT, () =>{
                console.log(`Server running on port ${PORT}`);
            });

        } catch (error) {
            console.log("Failed to start server: ",error.message);
            process.exit(1);
        } 
    };

    startServer();