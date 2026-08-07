const express = require("express");
const dotenv = require("dotenv");
const cookieParser = require("cookie-parser");

const connectDB = require("./src/config/db");
const authRoutes = require("./src/routes/Authroutes");
const productRoutes = require("./src/routes/productroutes");

dotenv.config();

const app = express();

// Connect Database
connectDB();

// ================= Middlewares =================
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// ================= Routes =================
app.use("/api/auth", authRoutes);
app.use("/api/product", productRoutes);

// Default Route
app.get("/", (req, res) => {
    res.send("Server is Running...");
});

// ================= Start Server =================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});