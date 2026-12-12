const express = require("express");
const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");
const multer = require("multer");
const Car = require("../models/Car");
const { requireAdmin } = require("../middleware/auth");

const router = express.Router();

/* ---------- Image upload (saved into backend/public/cars) ---------- */

const UPLOAD_DIR = path.join(__dirname, "../public/cars");
const ALLOWED_EXT = [".jpg", ".jpeg", ".png", ".webp", ".avif"];

fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const upload = multer({
    storage: multer.diskStorage({
        destination: (req, file, cb) => cb(null, UPLOAD_DIR),
        filename: (req, file, cb) => {
            const ext = path.extname(file.originalname).toLowerCase();
            const base =
                path
                    .basename(file.originalname, ext)
                    .toLowerCase()
                    .replace(/[^a-z0-9]+/g, "-")
                    .slice(0, 40) || "car";
            cb(null, `upload-${Date.now()}-${base}${ext}`);
        },
    }),
    limits: { fileSize: 5 * 1024 * 1024 },
    fileFilter: (req, file, cb) => {
        const ext = path.extname(file.originalname).toLowerCase();
        if (file.mimetype.startsWith("image/") && ALLOWED_EXT.includes(ext)) {
            cb(null, true);
        } else {
            cb(new Error("Only JPG, PNG, WEBP or AVIF images are allowed"));
        }
    },
});

const uploadImage = (req, res, next) => {
    upload.single("image")(req, res, (err) => {
        if (err) {
            const message =
                err.code === "LIMIT_FILE_SIZE" ? "Image must be under 5MB" : err.message;
            return res.status(400).json({ message });
        }
        next();
    });
};

// Only files uploaded through the dashboard are ever deleted from disk.
// Your original car photos are never touched.
const removeUploadedFile = (imagePath) => {
    if (typeof imagePath === "string" && imagePath.startsWith("/cars/upload-")) {
        fs.unlink(path.join(UPLOAD_DIR, path.basename(imagePath)), () => { });
    }
};

/* ---------- Helpers ---------- */

const STRING_FIELDS = ["name", "brand", "type", "transmission", "fuel", "description"];
const NUMBER_FIELDS = ["price", "seats", "year"];

// Whitelists fields so nothing unexpected can be written to the database
function parseCar(body) {
    const data = {};

    STRING_FIELDS.forEach((f) => {
        if (body[f] !== undefined) data[f] = String(body[f]).trim();
    });

    NUMBER_FIELDS.forEach((f) => {
        if (body[f] !== undefined && body[f] !== "") data[f] = Number(body[f]);
    });

    if (body.availability !== undefined) {
        data.availability = body.availability === true || body.availability === "true";
    }

    if (body.features !== undefined) {
        let list;
        try {
            list = JSON.parse(body.features);
        } catch {
            list = String(body.features).split(",");
        }
        data.features = (Array.isArray(list) ? list : [])
            .map((s) => String(s).trim())
            .filter(Boolean);
    }

    return data;
}

const sendError = (res, error, fallback) =>
    res.status(error.name === "ValidationError" ? 400 : 500).json({
        message: error.name === "ValidationError" ? error.message : fallback,
    });

const validId = (req, res, next) =>
    mongoose.isValidObjectId(req.params.id)
        ? next()
        : res.status(400).json({ message: "Invalid car id" });

/* ---------- Public ---------- */

// GET all cars, or by type using ?type=SUV
// (unavailable cars are included so the catalogue can show them dimmed)
router.get("/", async (req, res) => {
    try {
        const { type } = req.query;
        const cars = type ? await Car.find({ type }) : await Car.find();
        res.status(200).json(cars);
    } catch (error) {
        res.status(500).json({
            message: "Failed to retrieve cars",
            error: error.message,
        });
    }
});

// GET one car (used by the car details page)
router.get("/:id", validId, async (req, res) => {
    try {
        const car = await Car.findById(req.params.id);

        if (!car) return res.status(404).json({ message: "Car not found" });

        res.json(car);
    } catch (error) {
        res.status(500).json({ message: "Failed to retrieve car" });
    }
});

/* ---------- Admin only ---------- */

// Add a car (image required)
router.post("/", requireAdmin, uploadImage, async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: "Car image is required" });
        }

        const car = await Car.create({
            ...parseCar(req.body),
            image: `/cars/${req.file.filename}`,
        });

        res.status(201).json(car);
    } catch (error) {
        if (req.file) removeUploadedFile(`/cars/${req.file.filename}`);
        sendError(res, error, "Failed to add car");
    }
});

// Edit a car (image optional)
router.put("/:id", requireAdmin, validId, uploadImage, async (req, res) => {
    try {
        const car = await Car.findById(req.params.id);

        if (!car) {
            if (req.file) removeUploadedFile(`/cars/${req.file.filename}`);
            return res.status(404).json({ message: "Car not found" });
        }

        const oldImage = car.image;
        car.set(parseCar(req.body));
        if (req.file) car.image = `/cars/${req.file.filename}`;

        await car.save();

        if (req.file) removeUploadedFile(oldImage);

        res.json(car);
    } catch (error) {
        if (req.file) removeUploadedFile(`/cars/${req.file.filename}`);
        sendError(res, error, "Failed to update car");
    }
});

// Mark available / unavailable
router.patch("/:id/availability", requireAdmin, validId, async (req, res) => {
    try {
        const availability =
            req.body.availability === true || req.body.availability === "true";

        const car = await Car.findByIdAndUpdate(
            req.params.id,
            { availability },
            { new: true }
        );

        if (!car) return res.status(404).json({ message: "Car not found" });

        res.json(car);
    } catch (error) {
        sendError(res, error, "Failed to update availability");
    }
});

// Delete a car
router.delete("/:id", requireAdmin, validId, async (req, res) => {
    try {
        const car = await Car.findByIdAndDelete(req.params.id);

        if (!car) return res.status(404).json({ message: "Car not found" });

        removeUploadedFile(car.image);

        res.json({ message: "Car deleted" });
    } catch (error) {
        sendError(res, error, "Failed to delete car");
    }
});

module.exports = router;
