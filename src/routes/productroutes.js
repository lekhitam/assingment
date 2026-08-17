const express = require("express");
const router = express.Router();

const authMiddleware = require("../middlewares/authmiddleware");

const {
    createProduct,
    getAllProduct,
    getProductById,
    updateProduct,
    deleteProduct,
} = require("../controllers/productcontroller");

// ================= PRODUCT ROUTES =================

// Create Product
router.post("/createProduct", authMiddleware, createProduct);

// Get All Products
router.get("/getAllProduct", authMiddleware, getAllProduct);

// Search Products by Name
router.get("/search", authMiddleware, searchProductByName);

// Get Single Product by ID
router.get("/getSingleProduct/:id", authMiddleware, getProductById);

// Update Product
router.patch("/updateSingleProduct/:id", authMiddleware, updateProduct);

// Delete Product
router.delete("/deleteSingleProduct/:id", authMiddleware, deleteProduct);

module.exports = router;