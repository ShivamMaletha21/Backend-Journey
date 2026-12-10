let mongoose = require("mongoose");

let userSchema = new mongoose.Schema(

    {
        name : String,
        email: String,
        mobile: Number,
        password: String,
    },
     {
        timestamps: true,
     }
);

let UserModel = mongoose.model("User",userSchema);
module.exports = UserModel;