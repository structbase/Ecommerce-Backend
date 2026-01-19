const mongoose = require("mongoose");

const { Schema } = mongoose;

// Required ProductSchema 
const productSchema = new Schema({
    name: {
        type: String,
        required: [true, "Name is required for product."],
    },
    description: {
        type: String,
        required: [true, "Description is required for product."],
    },
    price: {
        type: Number,
        required: [true, "Price is required for product"],
        min: [0.01, "Price must be greater than 0"], // Validation for price > 0
    },
    category: {
        type: String,
        required: [true, "Category is required for product"],
    },
    inStock: {
        type: Boolean,
        default: true,
    },
    tags: {
        type: [String], 
        default: [],
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

// Compile the schema into a model
const Product = mongoose.model("Product", productSchema);

// Export the model (not the schema)
module.exports = Product;
