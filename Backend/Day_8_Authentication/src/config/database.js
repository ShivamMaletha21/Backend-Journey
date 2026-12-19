const mongoose = require("mongoose");

let connectDB = async () =>{
    try {
        await mongoose.connect(process.env.MONGO_DB_URL);
        console.log("mongodb connectd");
    }
    catch(error) {
        console.log("error in connecting db",error);
    }
};

module.exports = connectDB;