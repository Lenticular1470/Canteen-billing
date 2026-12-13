
const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();

app.use(express.json());

// Serve frontend files
app.use(express.static(path.join(__dirname, "../public")));

const ordersFile = path.join(__dirname, "orders.json");

// GET API
app.get("/api", (req, res) => {
    res.send("Canteen Billing Backend is Running!");
});

// POST API - Save order
app.post("/orders", (req, res) => {
    try {
        const order = req.body;

        const orders = JSON.parse(
            fs.readFileSync(ordersFile, "utf8")
        );

        order.orderId = "ORD" + Date.now();
        order.createdAt = new Date().toISOString();

        orders.push(order);

        fs.writeFileSync(
            ordersFile,
            JSON.stringify(orders, null, 2)
        );

        console.log("Order saved successfully!");

        res.status(201).json({
            message: "Order saved successfully!",
            order: order
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Unable to save order"
        });
    }
});

// Start server
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
