let mongoose = require("mongoose");

let connectDB = async() =>{

    try {

         await mongoose.connect(process.env.MONGO_URL);
         console.log("mongodb is connected");

    }

    catch (error) {
        console.log("Error in mongodb",error);
    }

   
};

module.exports = connectDB;