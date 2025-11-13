// src/pages/OrderSuccess.jsx
import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import axios from "axios";
import useCartStore from "../store/cartStore";

const BACKEND_URL = "http://localhost:5000/api";

export default function OrderSuccess() {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get("session_id");

  const { user } = useAuth();
  const { cart, clearCart } = useCartStore();

  useEffect(() => {
    const saveOrder = async () => {
      if (!sessionId || !user) return;
      try {
        const token = await user.getIdToken();

        await axios.post(
          `${BACKEND_URL}/order/verify-payment`,
          {
            sessionId,
            orderItems: Object.values(cart.restaurants).flatMap((r) =>
              r.items.map((i) => ({
                name: i.name,
                qty: i.qty,
                price: i.price,
              }))
            ),
          },
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        clearCart();
      } catch (err) {
        console.error("Order saving failed:", err);
      }
    };

    saveOrder();
  }, [sessionId, user]);

  return (
  <div
    className="qb-page"
    style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      textAlign: "center",
      paddingTop: "80px",
    }}
  >
    <h2 style={{ fontSize: "28px", fontWeight: "700", marginBottom: "10px" }}>
      ✅ Payment Successful!
    </h2>

    <p style={{ fontSize: "16px", opacity: 0.8, marginBottom: "25px" }}>
      Your order has been placed.
    </p>

    <a
      href="/"
      className="qb-checkout-btn"
      style={{
        marginTop: "15px",
        padding: "12px 22px",
        borderRadius: "10px",
        textDecoration: "none",
        fontSize: "16px",
        display: "inline-block",
      }}
    >
      Return Home
    </a>
  </div>
);
}
