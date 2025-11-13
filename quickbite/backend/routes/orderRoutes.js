import express from "express";
import { stripe } from "../config/stripe.js";   // ✅ FIXED
import authMiddleware from "../middlewares/authMiddleware.js";
import fs from "fs";
import path from "path";

const router = express.Router();
const ordersFile = path.resolve("data/orders.json");

// ✅ Helper to load/save orders
const loadOrders = () => {
  try {
    return JSON.parse(fs.readFileSync(ordersFile, "utf-8"));
  } catch {
    return [];
  }
};

const saveOrders = (orders) => {
  fs.writeFileSync(ordersFile, JSON.stringify(orders, null, 2));
};

/* ✅ CREATE CHECKOUT SESSION */
router.post("/create-checkout", authMiddleware, async (req, res) => {
  try {
    const { items } = req.body;

    const lineItems = items.map((item) => ({
      price_data: {
        currency: "inr",
        product_data: { name: item.name },
        unit_amount: item.price * 100,
      },
      quantity: item.quantity || item.qty,
    }));

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: lineItems,
      success_url: `${process.env.CLIENT_URL}/order-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.CLIENT_URL}/checkout`,
      metadata: { uid: req.user.uid },
    });

    res.json({ url: session.url });
  } catch (err) {
    console.error("Checkout Error:", err);
    res.status(500).json({ message: "Checkout failed" });
  }
});

/* ✅ VERIFY PAYMENT AND SAVE ORDER INTO orders.json */
router.post("/verify-payment", authMiddleware, async (req, res) => {
  try {
    const { sessionId, orderItems } = req.body;
    const session = await stripe.checkout.sessions.retrieve(sessionId);

    if (session.payment_status !== "paid") {
      return res.status(400).json({ message: "Payment not completed" });
    }

    const orders = loadOrders();

    orders.push({
      id: Date.now().toString(),
      userId: req.user.uid,
      items: orderItems,
      amount: session.amount_total / 100,
      createdAt: Date.now(),
    });

    saveOrders(orders);

    res.json({ success: true });
  } catch (err) {
    console.error("Verify Error:", err);
    res.status(500).json({ message: "Failed to save order" });
  }
});

/* ✅ GET ORDER HISTORY */
router.get("/history", authMiddleware, (req, res) => {
  try {
    const orders = loadOrders();
    const userOrders = orders.filter((o) => o.userId === req.user.uid);
    res.json(userOrders);
  } catch (err) {
    console.error("History Error:", err);
    res.status(500).json({ message: "Failed to fetch history" });
  }
});

export default router;
