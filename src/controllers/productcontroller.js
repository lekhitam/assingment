const Product = require("../models/productmodels");

const createProduct = async (req, res) => {
  try {
    const { name, SKU, description, price, category } = req.body;

    if (!name || !SKU || !description || !price || !category) {
      return res.status(400).json({ message: "All product fields are required" });
    }

    const existingProduct = await Product.findOne({ SKU });
    if (existingProduct) {
      return res.status(400).json({ message: "Product SKU already exists" });
    }

    const newProduct = new Product({ name, SKU, description, price, category });
    const savedProduct = await newProduct.save();

    return res.status(201).json({ message: "Product created successfully", product: savedProduct });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: error.message });
  }
};

const getAllProduct = async (req, res) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const skip = (page - 1) * limit;

    const products = await Product.find()
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    const total = await Product.countDocuments();

    return res.status(200).json({
      message: "Products fetched successfully",
      page,
      limit,
      total,
      products,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: error.message });
  }
};

const getProductById = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    return res.status(200).json({ message: "Product fetched successfully", product });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: error.message });
  }
};

const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    if (!Object.keys(updateData).length) {
      return res.status(400).json({ message: "At least one field is required to update" });
    }

    if (updateData.SKU) {
      const existingProduct = await Product.findOne({ SKU: updateData.SKU, _id: { $ne: id } });
      if (existingProduct) {
        return res.status(400).json({ message: "Product SKU already exists" });
      }
    }

    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    Object.assign(product, updateData);
    const updatedProduct = await product.save();

    return res.status(200).json({ message: "Product updated successfully", product: updatedProduct });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: error.message });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    await Product.findByIdAndDelete(id);
    return res.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createProduct,
  getAllProduct,
  getProductById,
  updateProduct,
  deleteProduct,
};
