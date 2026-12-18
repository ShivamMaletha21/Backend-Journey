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

// update
app.patch ("/products/:id", async (req,res)=>{

    try {

        // extracting id
        let {id} = req.params;

        // checking id format
        if (!mongoose.isObjectIdOrHexString(id)) {

            return res.status(400).json ({
                 message : "Invalid product id",
            });
        }

        // destructuring req body
        let {
            productName,
            description,
            amount,
            currency,
            category
        } = req.body ?? {};

        // creating an empty object for updates
        let updateData = {};

        if (productName !==undefined) {
            updateData.productName = productName;
        }
        if (description !== undefined) {
            updateData.description = description;
        }
        if (category !== undefined) {
            updateData.category = category;
        }

        if (amount !== undefined) {
            updateData["price.amount"] = amount;
        }

        if (currency !==undefined) {
            updateData["price.currency"] = currency;
        }

        // checking any fields were provided
        if (Object.keys(updateData).length ===0) {
            return res.status(400).json ({
                message: "No valid fields provided for update",
            });
        }

        // updating product in MongoDB

        let updatedProduct = await ProductModel.findByIdAndUpdate(
            id,
            {$set : updateData},

            {
                returnDocument: "after", // or you can use new:true;
                runValidators: true,
            },

        );

        // checking if product exists 
        if (!updatedProduct) {

            return res.status (404).json ({
                message: "product not found",
            });
        }

        // if product os sucessfully updates
        return res.status(200).json ({
            message: "product updates successfully",
            product: updatedProduct,
        });

    }

    catch (error) {

        console.log(error);
        
        if (error.name === "ValidationError" || 
            error.name === "CastError"
        )
        {
            return res.status(400).json ({
                message: error.message,
            });
        }

        return res.status(500).json ({
            message : "Internal server error",
        })
    }
});

module.exports = app;