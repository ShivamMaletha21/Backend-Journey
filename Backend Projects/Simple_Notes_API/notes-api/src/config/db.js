let mongoose = require("mongoose");
let connectDB = async() => {

    try {
        await mongoose.connect ("mongodb://localhost:27017/kodex");

        console.log("mongoose connected");
    }

    catch (error) {
        console.log("Error in connecting MongoDB",error);
    }
};

module.exports = connectDB;