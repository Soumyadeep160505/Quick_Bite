// backend/middlewares/authMiddleware.js

import { auth } from "../config/firebase.js";

const authMiddleware = async (req, res, next) => {
  try {
    const header = req.headers.authorization;

    if (!header) {
      return res.status(401).json({ message: "No token provided" });
    }

    const token = header.split(" ")[1];

    // ✅ Verify Firebase ID token
    const decoded = await auth.verifyIdToken(token);

    if (!decoded?.uid) {
      return res.status(401).json({ message: "Invalid token" });
    }

    // ✅ Attach uid so routes can use it
    req.user = { uid: decoded.uid };

    next();
  } catch (err) {
    console.error("🔥 Auth Middleware Error:", err);
    res.status(401).json({ message: "Authentication failed" });
  }
};

export default authMiddleware;
