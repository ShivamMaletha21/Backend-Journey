const express = require("express");
const ProductModel = require("./models/product.model");

const app = express();

app.use(express.json());

// CRUD - 1. Create
app.post("/create-product", async (req, res) => {
    try {
        // Destructuring
        let { productName, description, amount, currency, category } = req.body ?? {};

        // Checking required fields
        if (!productName || amount == null) {
            return res.status(400).json({
                message: "Product name and amount are required",
            });
        }

        // Creating product in MongoDB
        let newProduct = await ProductModel.create({
            productName,
            description,
            price: {
                amount,
                currency,
            },
            category,
        });

        // Sending success response
        return res.status(201).json({
            message: "Product created successfully",
            product: newProduct,
        });

    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({
                message: error.message,
            });
        }

        return res.status(500).json({
            message: "Internal server error",
        });
    }
});

module.exports = app;
