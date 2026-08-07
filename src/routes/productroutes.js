const express = require("express");
const router = express.Router();

const {
  createProduct,
  getAllProduct,
  getProductById,
  updateProduct,
  deleteProduct,
} = require("../controllers/productcontroller");

router.post("/createProduct", createProduct);
router.get("/getAllProduct", getAllProduct);
router.get("/getSingleProduct/:id", getProductById);
router.patch("/updateSingleProduct/:id", updateProduct);
router.delete("/deleteSingleProduct/:id", deleteProduct);

module.exports = router;