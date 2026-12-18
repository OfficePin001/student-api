
require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

app.use(cors({
    origin: [
        "https://student-timetable-generator.vercel.app",
        "http://localhost:8080"
    ],
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

const authRoutes = require("./routes/authRoutes");

const app = express();

// Middleware

app.use(express.json());

// API routes
app.use("/api/auth", authRoutes);

// Test route
app.get("/api/test", (req, res) => {
    res.json({
        success: true,
        message: "Student Timetable API is working!"
    });
});

// Database connection
const PORT = process.env.PORT || 8080;

mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected successfully");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error(
            "MongoDB connection failed:",
            error.message
        );
    });
