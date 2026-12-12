const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
const path = require("path");

dotenv.config();

const carRoutes = require("./routes/carRoutes");
const authRoutes = require("./routes/authRoutes");
const requestRoutes = require("./routes/requestRoutes");

if (!process.env.JWT_SECRET) {
    console.error("JWT_SECRET is missing from your .env file. Add it and restart.");
    process.exit(1);
}

const app = express();

const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Serve car images
app.use("/cars", express.static(path.join(__dirname, "public/cars")));

// Routes
app.use("/api/cars", carRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/requests", requestRoutes);

// Test route
app.get("/", (req, res) => {
    res.send("AureonFT backend is running!");
});

// Connect to MongoDB
mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected successfully!");

        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.error("MongoDB connection failed:", error.message);
    });
