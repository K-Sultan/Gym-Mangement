    const express = require("express");
    const cors = require("cors");

    const connectDB = require("./config/db");

    const app = express();

    connectDB();

const authRoutes = require("./routes/authRoutes");
const memberRoutes = require("./routes/memberRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");

    app.use(cors());
    app.use(express.json());
    app.use("/api/members", memberRoutes);
    app.use("/api/dashboard", dashboardRoutes);

    app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Gym Management API"
    });
    });


    app.use("/api/auth", authRoutes);

    module.exports = app;