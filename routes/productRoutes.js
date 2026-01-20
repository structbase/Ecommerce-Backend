const express = require("express");
const Product = require("../models/Product");
const router = express.Router();

/**
 * @route   POST /api/products
 * @desc    Create a new product entry in the database
 * @access  Public
 */
router.post("/", async (req, res) => {
    try {
        // Create a new document in MongoDB using request body data
        const product = await Product.create(req.body);

        // Return 201 (Created) with the newly created product
        res.status(201).json(product);
    } catch (error) {
        // Handle schema validation errors
        if (error.name === "ValidationError") {
            // Extract validation error messages
            const messages = Object.values(error.errors).map(
                (val) => val.message,
            );

            // Return 400 (Bad Request) for invalid client data
            return res.status(400).json({
                success: false,
                message: "Validation Failed",
                errors: messages,
            });
        }

        // Log unexpected server or database errors
        console.error(
            `[POST /api/products] Error creating entry:`,
            error.stack || error,
        );

        // Return 500 (Internal Server Error) for unhandled issues
        res.status(500).json({
            success: false,
            error: "Server Error",
        });
    }
});

/**
 * @route   GET /api/products/:id
 * @desc    Retrieve a single product by its unique ID
 * @access  Public
 */
router.get("/:id", async (req, res) => {
    try {
        // Find a single document by its MongoDB ObjectId
        const product = await Product.findById(req.params.id);

        // Return 404 if no matching product exists
        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found",
            });
        }

        // Return the found product
        res.status(200).json(product);
    } catch (error) {
        // Handle invalid MongoDB ObjectId format
        if (error.name === "CastError") {
            return res.status(400).json({
                success: false,
                message: "Invalid ID format",
            });
        }

        // Log unexpected server or database errors
        console.error(`[GET /api/products/${req.params.id}] Error:`, error);

        // Return 500 (Internal Server Error)
        res.status(500).json({
            success: false,
            error: "Server Error",
        });
    }
});

/**
 * @route   PUT /api/products/:id
 * @desc    Update an existing product by ID
 * @access  Public
 */
router.put("/:id", async (req, res) => {
    try {
        // Find a product by ID and apply updates from req.body
        // new: true returns the updated document
        // runValidators ensures schema validation on updates
        const updatedProduct = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true },
        );

        // Return 404 if no matching product exists
        if (!updatedProduct) {
            return res.status(404).json({
                success: false,
                message: "Product not found",
            });
        }

        // Return the updated product
        res.json(updatedProduct);
    } catch (error) {
        // Handle schema validation errors
        if (error.name === "ValidationError") {
            const messages = Object.values(error.errors).map(
                (val) => val.message,
            );

            return res.status(400).json({
                success: false,
                message: "Update Validation Failed",
                errors: messages,
            });
        }

        // Handle invalid MongoDB ObjectId format
        if (error.name === "CastError") {
            return res.status(400).json({
                success: false,
                message: "Invalid Product ID format",
            });
        }

        // Log unexpected server or database errors
        console.error(`[PUT /api/products/${req.params.id}] Error:`, error);

        // Return 500 (Internal Server Error)
        res.status(500).json({
            success: false,
            error: "Server Error",
        });
    }
});

/**
 * @route   DELETE /api/products/:id
 * @desc    Remove a product from the database by ID
 * @access  Public
 */
router.delete("/:id", async (req, res) => {
    try {
        // Find a product by ID and delete it
        const deletedProduct = await Product.findByIdAndDelete(req.params.id);

        // Return 404 if no matching product exists
        if (!deletedProduct) {
            return res.status(404).json({
                success: false,
                message: "Product not found",
            });
        }

        // Return successful deletion response
        res.json({
            success: true,
            message: "Product deleted successfully",
        });
    } catch (error) {
        // Handle invalid MongoDB ObjectId format
        if (error.name === "CastError") {
            return res.status(400).json({
                success: false,
                message: "Invalid Product ID format",
            });
        }

        // Log unexpected server or database errors
        console.error(`[DELETE /api/products/${req.params.id}] Error:`, error);

        // Return 500 (Internal Server Error)
        res.status(500).json({
            success: false,
            error: "Server Error",
        });
    }
});

/**
 * @route   GET /api/products
 * @desc    Retrieve all products with filtering, sorting, and pagination
 * @access  Public
 */
router.get("/", async (req, res) => {
    try {
        // Extract query parameters with default pagination values
        const {
            category,
            minPrice,
            maxPrice,
            sortBy,
            page = 1,
            limit = 10,
        } = req.query;

        // Build a dynamic MongoDB filter object
        const queryObj = {};

        if (category) {
            queryObj.category = category;
        }

        if (minPrice || maxPrice) {
            queryObj.price = {};
            if (minPrice) queryObj.price.$gte = Number(minPrice);
            if (maxPrice) queryObj.price.$lte = Number(maxPrice);
        }

        // Initialize the Mongoose query
        let query = Product.find(queryObj);

        // Apply sorting rules
        if (sortBy) {
            const sortMapping = {
                price_asc: "price",
                price_desc: "-price",
            };
            query = query.sort(sortMapping[sortBy] || "createdAt");
        } else {
            query = query.sort("-createdAt");
        }

        // Apply pagination rules
        const skip = (Number(page) - 1) * Number(limit);
        query = query.skip(skip).limit(Number(limit));

        // Execute the query
        const products = await query;

        // Return the list of products
        res.status(200).json(products);
    } catch (error) {
        // Log unexpected server or database errors
        console.error(`[GET /api/products] Error fetching entries:`, error);

        // Return 500 (Internal Server Error)
        res.status(500).json({
            success: false,
            error: "Server Error",
        });
    }
});

module.exports = router;