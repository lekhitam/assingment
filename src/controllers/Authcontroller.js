const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const {
    registerValidation,
    loginValidation,
} = require("../validation/authvalidation");

const {
    findUserByEmail,
    createUser,
} = require("../services/authservices");

// ================= REGISTER =================

const register = async (req, res) => {
    try {

        // Joi Validation
        const { error } = registerValidation(req.body);

        if (error) {
            return res.status(400).json({
                success: false,
                message: error.details[0].message,
            });
        }

        const { name, email, password } = req.body;

        // Check User Exists
        const existingUser = await findUserByEmail(email);

        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "User already exists",
            });
        }

        // Hash Password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create User
        await createUser({
            name,
            email,
            password: hashedPassword,
        });

        return res.status(201).json({
            success: true,
            message: "User Registered Successfully",
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// ================= LOGIN =================

const login = async (req, res) => {
    try {

        // Joi Validation
        const { error } = loginValidation(req.body);

        if (error) {
            return res.status(400).json({
                success: false,
                message: error.details[0].message,
            });
        }

        const { email, password } = req.body;

        // Find User
        const existingUser = await findUserByEmail(email);

        if (!existingUser) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        // Compare Password
        const isMatch = await bcrypt.compare(password, existingUser.password);

        if (!isMatch) {
            return res.status(400).json({
                success: false,
                message: "Invalid Password",
            });
        }

        // Generate JWT Token
        const token = jwt.sign(
            { id: existingUser._id },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        // Store Token in Cookie
        res.cookie("token", token, {
            httpOnly: true,
            maxAge: 24 * 60 * 60 * 1000,
        });

        return res.status(200).json({
            success: true,
            message: "Login Successful",
            token,
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// ================= LOGOUT =================

const logout = async (req, res) => {
    try {

        res.clearCookie("token", {
            httpOnly: true,
        });

        return res.status(200).json({
            success: true,
            message: "Logout Successful",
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
    register,
    login,
    logout,
};