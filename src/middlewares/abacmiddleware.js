const { ProductModel } = require("./model");
const policies = require("")
const loadProductData = async (req, res, next) => {
    const productData = await ProductModel.find(req.params.id);

    if(!productData) {
        return res.send("product not found")
    };

    res.product = productData;
    next();
}




const abacMiddleware = (action) => (req, res, next) => {
    const roles = policies[action];
    if(!roles) {
        return res.send("action not found")
    };

    const attributesObject = {
        user: req.user._id,
        product: req.products.owner
    };

    const isAllowed = roles.some((rule) => rule(attributesObject));

    if(!isAllowed){
        return res.send("you are not authorized to access this data")
    };

    next();
};

module.exports = { loadProductData, abacMiddleware }