
const express = require("express");
const cors = require("cors");
require("dotenv").config();
const mongoose = require("mongoose");
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Import task routes
const taskRoutes= require("./taskRoutes");

// Home route
app.get("/", (req, res) => {
    res.send("Welcome to TaskFlow Backend!");
});

// Health API
app.get("/api/health", (req, res) => {
    res.json({
        status: "Success",
        message: "TaskFlow Backend is running!"
    });
});

// Task routes
app.use("/api/tasks", taskRoutes);

// Server port

const PORT = process.env.PORT || 5000;

// Connect MongoDB and start server

mongoose.connect(process.env.MONGO_URI, {
    family: 4
})
.then(() => {
    console.log("MongoDB Connected Successfully!");

    app.listen(PORT, () => {
        console.log(`TaskFlow server running on port ${PORT}`);
    });
})
.catch((error) => {
    console.log("MongoDB Connection Error:", error.message);
});
