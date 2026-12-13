
const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();

app.use(express.json());

// File to store orders
const ordersFile = path.join(__dirname, "orders.json");

// GET API
app.get("/", (req, res) => {
    res.send("Canteen Billing Backend is Running");
});

// POST API - Save order
app.post("/orders", (req, res) => {
    const order = req.body;

    // Read existing orders
    const orders = JSON.parse(
        fs.readFileSync(ordersFile, "utf8")
    );

    // Generate order ID
    order.orderId = "ORD" + Date.now();

    // Add order date
    order.createdAt = new Date().toISOString();

    // Add new order
    orders.push(order);

    // Save orders into JSON file
    fs.writeFileSync(
        ordersFile,
        JSON.stringify(orders, null, 2)
    );

    console.log("Order saved successfully!");

    res.status(201).json({
        message: "Order saved successfully!",
        order: order
    });
});

// Start server
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
