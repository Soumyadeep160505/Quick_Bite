// src/pages/Checkout.jsx

import React, { useState } from "react";
import useCartStore from "../store/cartStore";
import { useAuth } from "../context/AuthContext";
import axios from "axios";

const BACKEND_URL = "http://localhost:5000"; // ✅ FIXED

const Checkout = () => {
  const { cart } = useCartStore();
  const { user } = useAuth();

  const [loading, setLoading] = useState(false);

  const restaurants = Object.values(cart.restaurants);

  const handlePayment = async () => {
    try {
      setLoading(true);

      // ✅ Prepare items for Stripe
      const items = restaurants.flatMap((rest) =>
        rest.items.map((item) => ({
          name: item.name,
          quantity: item.qty,
          price: item.price,
        }))
      );

      if (!items.length) {
        alert("Your cart is empty!");
        return;
      }

      // ✅ Correct backend route
      const res = await axios.post(
        `${BACKEND_URL}/api/order/create-checkout`,
        { items },
        {
          headers: {
            Authorization: `Bearer ${await user.getIdToken()}`,
          },
        }
      );

      if (res.data.url) {
        window.location.href = res.data.url;
      }
    } catch (err) {
      console.error("Checkout Error:", err);
      alert("Payment failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="qb-page">
      <h2>Checkout</h2>

      {restaurants.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {restaurants.map((rest) => (
            <div key={rest.id} style={{ marginBottom: 25 }}>
              <h3 style={{ marginBottom: 10, fontWeight: 700 }}>
                {rest.name}
              </h3>

              {rest.items.map((item) => (
                <div
                  key={item.id}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "10px 0",
                    borderBottom: "1px solid #eee",
                  }}
                >
                  <span>
                    {item.name} × {item.qty}
                  </span>
                  <span>₹{item.linePrice}</span>
                </div>
              ))}
            </div>
          ))}

          <div
            style={{
              marginTop: 20,
              paddingTop: 15,
              borderTop: "2px solid #ddd",
              fontWeight: 700,
              fontSize: 18,
            }}
          >
            Total: ₹{cart.grandTotals.total}
          </div>

          <button
            className="qb-checkout-btn"
            onClick={handlePayment}
            disabled={loading}
            style={{ marginTop: 20 }}
          >
            {loading ? "Processing..." : "Pay with Stripe"}
          </button>
        </>
      )}
    </div>
  );
};

export default Checkout;
