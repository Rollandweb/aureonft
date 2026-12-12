const mongoose = require("mongoose");

const rentalRequestSchema = new mongoose.Schema(
    {
        car: { type: mongoose.Schema.Types.ObjectId, ref: "Car", required: true },

        // Snapshot of the car at the time of the request, so the request
        // still reads properly even if the car is edited or deleted later
        carName: { type: String, required: true },
        carBrand: { type: String, default: "" },
        carPrice: { type: Number, default: 0 },
        carImage: { type: String, default: "" },

        name: { type: String, required: true, trim: true },
        phone: { type: String, required: true, trim: true },
        email: { type: String, required: true, trim: true, lowercase: true },
        pickupDate: { type: Date, required: true },
        returnDate: { type: Date, required: true },
        message: { type: String, default: "", trim: true },

        status: { type: String, enum: ["pending", "approved"], default: "pending" },
    },
    { timestamps: true }
);

module.exports = mongoose.model("RentalRequest", rentalRequestSchema);
