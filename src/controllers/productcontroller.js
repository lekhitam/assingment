const productValidation = require("../validation/productvalidation");

const {
    createProductService,
    getAllProductService,
    getProductByIdService,
    getProductBySKUService,
    getProductsByNameService,
    updateProductService,
    deleteProductService,
} = require("../services/productservices");

// ================= CREATE PRODUCT =================

const createProduct = async (req, res) => {
    try {

        // Joi Validation
        const { error } = productValidation(req.body);

        if (error) {
            return res.status(400).json({
                success: false,
                message: error.details[0].message,
            });
        }

        const { name, SKU, description, price, category } = req.body;

        // Check Product Already Exists
        const existingProduct = await getProductBySKUService(SKU);

        if (existingProduct) {
            return res.status(400).json({
                success: false,
                message: "Product SKU already exists",
            });
        }

        // Create Product
        const savedProduct = await createProductService({
            name,
            SKU,
            description,
            price,
            category,
        });

        return res.status(201).json({
            success: true,
            message: "Product created successfully",
            product: savedProduct,
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// ================= GET ALL PRODUCTS =================

const getAllProduct = async (req, res) => {
    try {

        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 10;

        const { products, total } = await getAllProductService(page, limit);

        return res.status(200).json({
            success: true,
            message: "Products fetched successfully",
            total,
            page,
            limit,
            products,
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// ================= GET PRODUCT BY NAME =================

const searchProductByName = async (req, res) => {
    try {
        const { name } = req.query;

        if (!name || !name.trim()) {
            return res.status(400).json({
                success: false,
                message: "Product name is required for search",
            });
        }

        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 10;

        const { products, total } = await getProductsByNameService(name, page, limit);

        return res.status(200).json({
            success: true,
            message: "Products fetched successfully",
            total,
            page,
            limit,
            products,
        });
    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// ================= GET PRODUCT BY ID =================

const getProductById = async (req, res) => {
    try {

        const { id } = req.params;

        const product = await getProductByIdService(id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Product fetched successfully",
            product,
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// ================= UPDATE PRODUCT =================

const updateProduct = async (req, res) => {
    try {

        const { id } = req.params;
        const updateData = req.body;

        if (Object.keys(updateData).length === 0) {
            return res.status(400).json({
                success: false,
                message: "At least one field is required to update",
            });
        }

        // Check Duplicate SKU
        if (updateData.SKU) {

            const existingProduct = await getProductBySKUService(updateData.SKU);

            if (
                existingProduct &&
                existingProduct._id.toString() !== id
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Product SKU already exists",
                });
            }
        }

        const updatedProduct = await updateProductService(id, updateData);

        if (!updatedProduct) {
            return res.status(404).json({
                success: false,
                message: "Product not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Product updated successfully",
            product: updatedProduct,
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// ================= DELETE PRODUCT =================

const deleteProduct = async (req, res) => {
    try {

        const { id } = req.params;

        const deletedProduct = await deleteProductService(id);

        if (!deletedProduct) {
            return res.status(404).json({
                success: false,
                message: "Product not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Product deleted successfully",
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// ================= EXPORT =================

module.exports = {
    createProduct,
    getAllProduct,
    getProductById,
    updateProduct,
    deleteProduct,
};