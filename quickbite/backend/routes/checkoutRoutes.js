import express from "express";
import authMiddleware from "../middlewares/authMiddleware.js";
import { createCheckoutSession, verifyPayment } from "../controllers/checkoutController.js";

const router = express.Router();

router.post("/create-checkout", authMiddleware, createCheckoutSession);
router.post("/verify", authMiddleware, verifyPayment);

export default router;
