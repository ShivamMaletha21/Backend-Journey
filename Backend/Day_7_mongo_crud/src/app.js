const express = require("express");
const mongoose = require("mongoose");
const ProductModel = require("./models/product.model");

const app = express();

app.use(express.json());

// CRUD - 1. Create Product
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


// CRUD - 2. Read All Products
app.get("/products", async (req, res) => {
    try {

        // Fetching all products from MongoDB
        let products = await ProductModel.find();

        return res.status(200).json({
            message: "Products fetched successfully",
            products: products,
        });

    } catch (error) {
        return res.status(500).json({
            message: "Internal server error",
        });
    }
});


// CRUD - 3. Read Single Product
app.get("/products/:id", async (req, res) => {
    try {

        // Extracting ID from URL
        let { id } = req.params;

        // Checking ID format
        if (!mongoose.isObjectIdOrHexString(id)) {
            return res.status(400).json({
                message: "Invalid product ID",
            });
        }

        // Finding product by ID
        let product = await ProductModel.findById(id);

        // Checking if product exists
        if (!product) {
            return res.status(404).json({
                message: "Product not found",
            });
        }

        // Sending success response
        return res.status(200).json({
            message: "Product fetched successfully",
            product: product,
        });

    } catch (error) {
        return res.status(500).json({
            message: "Internal server error",
        });
    }
});


// CRUD - 4. Delete product

app.delete("/products/:id", async (req, res) => {
    try {
        // Extracting ID
        let { id } = req.params;

        // Checking ID format
        if (!mongoose.isObjectIdOrHexString(id)) {
            return res.status(400).json({
                message: "Invalid product ID",
            });
        }

        // Deleting product from MongoDB
        let deletedProduct = await ProductModel.findByIdAndDelete(id);

        // Checking if product exists
        if (!deletedProduct) {
            return res.status(404).json({
                message: "Product not found",
            });
        }

        return res.status(200).json({
            message: "Product deleted successfully",
            product: deletedProduct,
        });

    } catch (error) {
        return res.status(500).json({
            message: "Internal server error",
        });
    }
});

module.exports = app;