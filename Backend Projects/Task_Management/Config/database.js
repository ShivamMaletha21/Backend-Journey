// it handles mongodb connections
const mongoose = require ("mongoose");

const connectDB = async() =>{
    try {
        await mongoose.connect(process.env.MONGO_DB_URL);
    }
    catch (error) {
        throw error;
    }
};

module.exports = connectDB;