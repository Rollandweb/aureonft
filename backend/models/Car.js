const mongoose = require("mongoose");

const carSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },

        brand: {
            type: String,
            required: true,
        },

        type: {
            type: String,
            required: true,
        },

        price: {
            type: Number,
            required: true,
        },

        seats: {
            type: Number,
            required: true,
        },

        transmission: {
            type: String,
            required: true,
        },

        fuel: {
            type: String,
            required: true,
        },

        image: {
            type: String,
            required: true,
        },

        description: {
            type: String,
            required: true,
        },

        availability: {
            type: Boolean,
            default: true,
        },

        year: {
            type: Number,
            required: true,
        },

        features: {
            type: [String],
            default: [],
        },
    },
    {
        timestamps: true,
    }
);

const Car = mongoose.model("Car", carSchema);

module.exports = Car;