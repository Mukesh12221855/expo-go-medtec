const express = require("express");
const router = express.Router();
const Order = require("../models/Order");
const User = require("../models/User");
const { protect } = require("../middlewares/authMiddleware");

// Create Order after payment (Stripe)
router.post("/", protect, async (req, res) => {
  console.log("🧾 User from token:", req.user);
  console.log("🛒 Order body received:", req.body);

  try {
    const { items, totalPrice, shippingName, shippingAddress } = req.body;
    const userId = req.user.id;

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: "Items list is empty or invalid" });
    }

    if (!shippingName || !shippingAddress || !totalPrice) {
      return res.status(400).json({ message: "Missing order details" });
    }

    const formattedItems = items.map((item) => ({
      name: item.name,
      quantity: item.quantity,
      price: item.price,
    }));

    const newOrder = new Order({
      userId: user._id,
      userName: user.name || "N/A",       // ← fallback added
      userEmail: user.email || "N/A",     // ← fallback added
      shippingName,
      shippingAddress,
      items: formattedItems,
      totalPrice,
    });

    await newOrder.save();
    console.log("✅ Order saved:", newOrder);

    return res.status(201).json({ message: "Order placed successfully", order: newOrder });
  } catch (error) {
    console.error("❌ Order error:", error);
    return res.status(500).json({ message: "Order failed", error: error.message });
  }
});


// ✅ Fetch orders for logged-in user
router.get("/", protect, async (req, res) => {
  try {
    const userId = req.user.id;
    const orders = await Order.find({ userId }).sort({ createdAt: -1 }); // newest first
    res.status(200).json(orders);
  } catch (err) {
    console.error("❌ Failed to fetch orders:", err);
    res.status(500).json({ message: "Failed to load orders" });
  }
});

module.exports = router;
