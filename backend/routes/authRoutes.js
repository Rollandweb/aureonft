const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const rateLimit = require("express-rate-limit");
const User = require("../models/User");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();

// Slow down password guessing: 10 login attempts per 15 minutes per IP
const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    message: { message: "Too many login attempts. Try again in 15 minutes." },
});

const publicUser = (u) => ({ id: u._id, name: u.name, email: u.email, role: u.role });

// POST /api/auth/login
router.post("/login", loginLimiter, async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required" });
        }

        const user = await User.findOne({
            email: String(email).toLowerCase().trim(),
        }).select("+password");

        const valid = user && (await bcrypt.compare(String(password), user.password));

        if (!valid) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "8h" });

        res.json({ token, user: publicUser(user) });
    } catch (error) {
        res.status(500).json({ message: "Login failed", error: error.message });
    }
});

// GET /api/auth/me  (lets the frontend confirm a stored token is still valid)
router.get("/me", requireAuth, (req, res) => {
    res.json({ user: publicUser(req.user) });
});

module.exports = router;
