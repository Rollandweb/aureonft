const express = require("express");
const mongoose = require("mongoose");
const rateLimit = require("express-rate-limit");
const Car = require("../models/Car");
const RentalRequest = require("../models/RentalRequest");
const { requireAdmin } = require("../middleware/auth");

const router = express.Router();

// The request form is public, so limit how fast one person can send them
const createLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    message: { message: "Too many requests. Please try again in a few minutes." },
});

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+()\d][\d\s()+-]{6,19}$/;
const DAY = 24 * 60 * 60 * 1000;

const parseDay = (value) => {
    const d = new Date(`${value}T00:00:00.000Z`);
    return Number.isNaN(d.getTime()) ? null : d;
};

const validId = (req, res, next) =>
    mongoose.isValidObjectId(req.params.id)
        ? next()
        : res.status(400).json({ message: "Invalid id" });


/* ---------- Public: customer sends a rental request ---------- */

router.post("/", createLimiter, async (req, res) => {
    try {
        const { carId, name, phone, email, pickupDate, returnDate, message } = req.body;

        if (!mongoose.isValidObjectId(carId)) {
            return res.status(400).json({ message: "Invalid car" });
        }

        const cleanName = String(name || "").trim();
        const cleanPhone = String(phone || "").trim();
        const cleanEmail = String(email || "").trim().toLowerCase();
        const cleanMessage = String(message || "").trim();

        if (cleanName.length < 2 || cleanName.length > 80) {
            return res.status(400).json({ message: "Please enter your full name" });
        }
        if (!PHONE_RE.test(cleanPhone)) {
            return res.status(400).json({ message: "Please enter a valid phone number" });
        }
        if (!EMAIL_RE.test(cleanEmail) || cleanEmail.length > 120) {
            return res.status(400).json({ message: "Please enter a valid email address" });
        }
        if (cleanMessage.length > 500) {
            return res.status(400).json({ message: "Message must be under 500 characters" });
        }

        const pickup = parseDay(pickupDate);
        const dropoff = parseDay(returnDate);

        if (!pickup || !dropoff) {
            return res.status(400).json({ message: "Please choose pick-up and return dates" });
        }
        // one day of tolerance so time zones can't reject "today"
        if (pickup.getTime() < Date.now() - 2 * DAY) {
            return res.status(400).json({ message: "Pick-up date can't be in the past" });
        }
        if (dropoff < pickup) {
            return res.status(400).json({ message: "Return date must be after the pick-up date" });
        }

        const car = await Car.findById(carId);

        if (!car) {
            return res.status(404).json({ message: "Car not found" });
        }
        if (car.availability === false) {
            return res.status(409).json({ message: "Sorry, this car is currently unavailable" });
        }

        await RentalRequest.create({
            car: car._id,
            carName: car.name,
            carBrand: car.brand,
            carPrice: car.price,
            carImage: car.image,
            name: cleanName,
            phone: cleanPhone,
            email: cleanEmail,
            pickupDate: pickup,
            returnDate: dropoff,
            message: cleanMessage,
        });

        res.status(201).json({ message: "Request sent" });
    } catch (error) {
        res.status(500).json({ message: "Could not send your request" });
    }
});


/* ---------- Admin only ---------- */

// List requests (newest first). Optional ?status=pending or ?status=approved
router.get("/", requireAdmin, async (req, res) => {
    try {
        const filter = ["pending", "approved"].includes(req.query.status)
            ? { status: req.query.status }
            : {};

        const requests = await RentalRequest.find(filter)
            .sort({ createdAt: -1 })
            .populate("car", "availability");

        res.json(requests);
    } catch (error) {
        res.status(500).json({ message: "Failed to load requests" });
    }
});

// Approve: marks the request approved and the car unavailable
router.patch("/:id/approve", requireAdmin, validId, async (req, res) => {
    try {
        const request = await RentalRequest.findById(req.params.id);

        if (!request) return res.status(404).json({ message: "Request not found" });
        if (request.status === "approved") return res.json(request);

        const car = await Car.findById(request.car);

        if (!car) {
            return res.status(404).json({ message: "This car no longer exists" });
        }
        if (car.availability === false) {
            return res.status(409).json({
                message: "This car is already unavailable. Make it available again first.",
            });
        }

        car.availability = false;
        await car.save();

        request.status = "approved";
        await request.save();

        res.json(request);
    } catch (error) {
        res.status(500).json({ message: "Could not approve request" });
    }
});

// Reject: deletes the request
router.delete("/:id", requireAdmin, validId, async (req, res) => {
    try {
        const request = await RentalRequest.findByIdAndDelete(req.params.id);

        if (!request) return res.status(404).json({ message: "Request not found" });

        res.json({ message: "Request deleted" });
    } catch (error) {
        res.status(500).json({ message: "Could not delete request" });
    }
});

module.exports = router;
