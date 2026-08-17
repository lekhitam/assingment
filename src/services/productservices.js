const Product = require("../models/productmodels");

// Create Product
const createProductService = async (productData) => {
    return await Product.create(productData);
};

// Get All Products
const getAllProductService = async (page, limit) => {
    const skip = (page - 1) * limit;

    const products = await Product.find()
        .skip(skip)
        .limit(limit)
        .sort({ createdAt: -1 });

    const total = await Product.countDocuments();

    return { products, total };
};

// Get Product By ID
const getProductByIdService = async (id) => {
    return await Product.findById(id);
};

// Get Products By Name
const getProductsByNameService = async (name, page, limit) => {
    const skip = (page - 1) * limit;
    const query = {
        name: { $regex: name, $options: "i" },
    };

    const products = await Product.find(query)
        .skip(skip)
        .limit(limit)
        .sort({ createdAt: -1 });

    const total = await Product.countDocuments(query);

    return { products, total };
};

// Get Product By SKU
const getProductBySKUService = async (SKU) => {
    return await Product.findOne({ SKU });
};

// Update Product
const updateProductService = async (id, updateData) => {
    return await Product.findByIdAndUpdate(id, updateData, {
        new: true,
        runValidators: true,
    });
};

// Delete Product
const deleteProductService = async (id) => {
    return await Product.findByIdAndDelete(id);
};

module.exports = {
    createProductService,
    getAllProductService,
    getProductByIdService,
    getProductBySKUService,
    updateProductService,
    deleteProductService,
};