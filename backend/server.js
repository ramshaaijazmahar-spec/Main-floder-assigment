const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 5000;
// Middleware
app.use(cors());
app.use(express.json());
// Temporary in-memory storage
let users = [];
let nextId = 1;
// POST API - Create a user
app.post("/api/users", (req, res) => {
    const { userName, contactNumber, address } = req.body;
    if (
        typeof userName !== "string" || !userName.trim() ||
        typeof contactNumber !== "string" || !contactNumber.trim() ||
        typeof address !== "string" || !address.trim()
    ) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }
    const newUser = {
        id: nextId++,
        userName: userName.trim(),
        contactNumber: contactNumber.trim(),
        address: address.trim()
    };
    users.push(newUser);
    res.status(201).json({
        message: "User created successfully",
        user: newUser
    });
});
// GET API - Get all users
app.get("/api/users", (req, res) => {
    res.status(200).json({
        message: "Users fetched successfully",
        users: users
    });
});
// GET API - Get one user by ID
app.get("/api/users/:id", (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id < 1) {
        return res.status(400).json({
            message: "Invalid user ID"
        });
    }
    const user = users.find((u) => u.id === id);
    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }
    res.status(200).json({
        message: "User fetched successfully",
        user: user
    });
});
// PUT API - Update all user fields
app.put("/api/users/:id", (req, res) => {
    const id = Number(req.params.id);
    const { userName, contactNumber, address } = req.body;
    if (!Number.isInteger(id) || id < 1) {
        return res.status(400).json({
            message: "Invalid user ID"
        });
    }
    const user = users.find((u) => u.id === id);
    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }
    if (
        typeof userName !== "string" || !userName.trim() ||
        typeof contactNumber !== "string" || !contactNumber.trim() ||
        typeof address !== "string" || !address.trim()
    ) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }
    user.userName = userName.trim();
    user.contactNumber = contactNumber.trim();
    user.address = address.trim();
    res.status(200).json({
        message: "User updated successfully",
        user: user
    });
});
// DELETE API - Delete a user
app.delete("/api/users/:id", (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id < 1) {
        return res.status(400).json({
            message: "Invalid user ID"
        });
    }
    const userIndex = users.findIndex((u) => u.id === id);
    if (userIndex === -1) {
        return res.status(404).json({
            message: "User not found"
        });
    }
    const deletedUser = users.splice(userIndex, 1);
    res.status(200).json({
        message: "User deleted successfully",
        user: deletedUser[0]
    });
});
// Start the server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});