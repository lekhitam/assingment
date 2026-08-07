const Auth = require("../models/Authmodel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// ================= REGISTER =================

const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Validation
        if (!name || !email || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        // Check user already exists
        const existingUser = await Auth.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                message: "User already exists"
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        const newUser = new Auth({
            name,
            email,
            password: hashedPassword
        });

        // Save user
        await newUser.save();

        return res.status(201).json({
            message: "User Registered Successfully"
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            message: error.message
        });
    }
};

// ================= LOGIN =================

const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Email and Password are required" });
        }

        const existingUser = await Auth.findOne({ email });
        if (!existingUser) {
            return res.status(404).json({ message: "User not found" });
        }

        const isMatch = await bcrypt.compare(password, existingUser.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid Password" });
        }

        const token = jwt.sign({ id: existingUser._id }, process.env.JWT_SECRET, {
            expiresIn: "1d",
        });

        res.cookie("token", token, {
            httpOnly: true,
            maxAge: 24 * 60 * 60 * 1000,
        });

        return res.status(200).json({ message: "Login Successful" });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: error.message });
    }
};

// ================= LOGOUT =================

const logout = async (req, res) => {
    try {
        res.clearCookie("token", {
            httpOnly: true,
        });
        return res.status(200).json({ message: "Logout Successful" });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: error.message });
    }
};

// ================= EXPORT =================

module.exports = {
    register,
    login,
    logout,
};