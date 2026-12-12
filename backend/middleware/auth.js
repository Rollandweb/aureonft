const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Checks the token and loads the user from the database
async function requireAuth(req, res, next) {
    const header = req.headers.authorization || "";
    const token = header.startsWith("Bearer ") ? header.slice(7) : null;

    if (!token) {
        return res.status(401).json({ message: "Authentication required" });
    }

    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(payload.id);

        if (!user) {
            return res.status(401).json({ message: "Account no longer exists" });
        }

        req.user = user;
        next();
    } catch {
        res.status(401).json({ message: "Session expired. Please sign in again." });
    }
}

// Same as above, but the role is read from the database on every request,
// so removing someone's admin role takes effect immediately.
function requireAdmin(req, res, next) {
    requireAuth(req, res, () => {
        if (req.user.role !== "admin") {
            return res.status(403).json({ message: "Admin access required" });
        }
        next();
    });
}

module.exports = { requireAuth, requireAdmin };
