const mongoose = require("mongoose");

const memberSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },

        phone: {
            type: String,
            required: true,
        },

        subscriptionType: {
            type: String,
            enum: ["monthly", "3months", "6months", "yearly"],
            default: "monthly",
        },

        startDate: {
            type: Date,
            default: Date.now,
        },

        endDate: {
            type: Date,
        },

        status: {
            type: String,
            enum: ["active", "expired"],
            default: "active",
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Member", memberSchema);