let mongoose = require("mongoose");


// creating schema
let productSchema = new mongoose.Schema(
    {
        productName: {
            type: String,
            required: true,
        },

        description: {
            type: String,
            default: "Description"
        },

        category: {
            type: String,
            enum: ["Men", "Women", "Kids"],
            default: "Men",
        },

        price: {
            amount: {
                type: Number,
                required: true,
            },

            currency: {
                type: String,
                enum: ["INR", "USD"],
                default: "INR",
            },
        },
    }
);

// creating model from schema
const ProductModel = mongoose.model ("Product",productSchema);
module.exports = ProductModel;