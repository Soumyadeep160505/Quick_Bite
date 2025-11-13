import { stripe } from "../config/stripe.js";
import { db } from "../config/firebase.js";

// ✅ Create checkout session
export const createCheckoutSession = async (req, res) => {
  try {
    const { items } = req.body;

    if (!items || !items.length)
      return res.status(400).json({ message: "Cart empty" });

    const lineItems = items.map((item) => ({
      price_data: {
        currency: "inr",
        product_data: { name: item.name },
        unit_amount: item.price * 100,
      },
      quantity: item.quantity,
    }));

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      line_items: lineItems,
      success_url: `${process.env.CLIENT_URL}/order-status?success=true`,
cancel_url: `${process.env.CLIENT_URL}/order-status?success=false`,

      metadata: { uid: req.user.uid },
    });

    res.json({ url: session.url, sessionId: session.id });
  } catch (err) {
    res.status(500).json({ message: "Session creation failed" });
  }
};

// ✅ Verify payment + save order
export const verifyPayment = async (req, res) => {
  try {
    const { sessionId, cart } = req.body;

    const session = await stripe.checkout.sessions.retrieve(sessionId);

    if (session.payment_status !== "paid") {
      return res.status(400).json({ message: "Payment not completed" });
    }

    const order = {
      userId: req.user.uid,
      items: cart,
      amount: session.amount_total / 100,
      paymentId: session.id,
      status: "completed",
      createdAt: Date.now(),
    };

    await db.collection("orders").add(order);

    res.json({ message: "Order saved" });
  } catch (err) {
    res.status(500).json({ message: "Payment verify failed" });
  }
};
