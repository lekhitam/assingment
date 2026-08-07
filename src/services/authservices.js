const Auth = require("../models/Authmodel");

// Find User By Email
const findUserByEmail = async (email) => {
    return await Auth.findOne({ email });
};

// Create User
const createUser = async (userData) => {
    return await Auth.create(userData);
};

// Find User By ID
const findUserById = async (id) => {
    return await Auth.findById(id);
};

module.exports = {
    findUserByEmail,
    createUser,
    findUserById,
};