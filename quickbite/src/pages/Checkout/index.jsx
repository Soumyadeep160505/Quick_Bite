import React from "react";
import useCartStore from "../../store/cartStore";

const Checkout = () => {
  const { items } = useCartStore();

  const subtotal = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const deliveryFee = subtotal > 0 ? 29 : 0;
  const total = subtotal + deliveryFee;

  return (
    <div className="qb-page" style={{ paddingTop: 10 }}>

      {/* PAGE TITLE */}
      <h1
        style={{
          fontSize: "28px",
          marginBottom: "20px",
          fontWeight: "900",
          color: "#ff2b2b",
        }}
      >
        Checkout
      </h1>

      {/* EMPTY CART */}
      {items.length === 0 ? (
        <p style={{ opacity: 0.7 }}>Your cart is empty.</p>
      ) : (
        <div
          style={{
            background: "#ffffff",
            borderRadius: "16px",
            padding: "20px",
            border: "1px solid #f5cccc",
            boxShadow: "0 6px 18px rgba(255, 90, 90, 0.15)",
          }}
        >
          {/* ORDER SUMMARY TITLE */}
          <h2
            style={{
              fontSize: "20px",
              marginBottom: "14px",
              fontWeight: "800",
              color: "#333",
            }}
          >
            Order Summary
          </h2>

          {/* ITEM LIST */}
          <div>
            {items.map((item) => (
              <div
                key={item.id}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "12px",
                  paddingBottom: "10px",
                  borderBottom: "1px dashed #f1b3b3",
                }}
              >
                <span style={{ fontWeight: 600 }}>{item.name}</span>
                <span style={{ fontWeight: 700 }}>
                  ₹{item.price * item.quantity}
                </span>
              </div>
            ))}
          </div>

          {/* PRICE BREAKDOWN */}
          <div style={{ marginTop: "20px", fontSize: "15px" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "10px",
              }}
            >
              <span>Subtotal</span>
              <strong>₹{subtotal}</strong>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "8px",
              }}
            >
              <span>Delivery Fee</span>
              <strong>₹{deliveryFee}</strong>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginTop: "15px",
                paddingTop: "10px",
                borderTop: "1px solid #f1b3b3",
                fontSize: "18px",
                fontWeight: "900",
              }}
            >
              <span>Total</span>
              <span>₹{total}</span>
            </div>
          </div>

          {/* PAY NOW BUTTON */}
          <button
            className="qb-checkout-btn"
            style={{ marginTop: "20px", width: "100%" }}
          >
            Pay Now
          </button>
        </div>
      )}
    </div>
  );
};

export default Checkout;
