import { db } from "../config/firebase.js";

// ✅ Get order history
export const getOrderHistory = async (req, res) => {
  try {
    const uid = req.user.uid;

    const snapshot = await db
      .collection("orders")
      .where("userId", "==", uid)
      .orderBy("createdAt", "desc")
      .get();

    const orders = [];
    snapshot.forEach((doc) => orders.push({ id: doc.id, ...doc.data() }));

    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch order history" });
  }
};

// ✅ Get order details
export const getOrderById = async (req, res) => {
  try {
    const uid = req.user.uid;
    const id = req.params.id;

    const doc = await db.collection("orders").doc(id).get();

    if (!doc.exists) {
      return res.status(404).json({ message: "Order not found" });
    }

    if (doc.data().userId !== uid) {
      return res.status(403).json({ message: "Not allowed" });
    }

    res.json({ id: doc.id, ...doc.data() });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch order" });
  }
};
