const mongoose = require("mongoose");

let connectDB =  async () => {

    try {

        await mongoose.connect('mongodb+srv://shivam:maletha123@cluster0.0tf9ipd.mongodb.net/database_name')

        console.log("mongodb connected");


    }
    catch (error) {

        console.log ("error in connecting DB",error);

    }
};

module.exports = connectDB;