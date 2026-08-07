const Joi = require("joi");

const productValidation = (data) => {
    const schema = Joi.object({
        name: Joi.string()
            .min(2)
            .max(100)
            .required(),

        SKU: Joi.string()
            .required(),

        description: Joi.string()
            .allow("")
            .optional(),

        price: Joi.number()
            .positive()
            .required(),

        category: Joi.string()
            .required()
    });

    return schema.validate(data);
};

module.exports = productValidation;