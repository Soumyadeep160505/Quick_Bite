import { db } from "../config/firebase.js";

// ✅ Get user profile
export const getUserProfile = async (req, res) => {
  try {
    const uid = req.user.uid;

    const userDoc = await db.collection("users").doc(uid).get();

    if (!userDoc.exists) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(userDoc.data());
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch profile" });
  }
};

// ✅ Update user profile
export const updateUserProfile = async (req, res) => {
  try {
    const uid = req.user.uid;

    await db.collection("users").doc(uid).set(req.body, { merge: true });

    res.json({ message: "Profile updated" });
  } catch (err) {
    res.status(500).json({ message: "Failed to update profile" });
  }
};
