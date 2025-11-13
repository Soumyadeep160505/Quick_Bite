// src/components/cart/CartDrawer.jsx

import React from "react";
import useCartStore from "../../store/cartStore";

const CartDrawer = () => {
  const { cart, isOpen, toggleCart, updateQuantity, removeItem } = useCartStore();

  const restaurants = Object.values(cart.restaurants);

  return (
    <div className={`qb-cart-drawer ${isOpen ? "open" : ""}`}>
      
      {/* HEADER */}
      <div className="qb-cart-header">
        <span>Your Cart</span>

        <span
          onClick={toggleCart}
          style={{
            cursor: "pointer",
            fontSize: "22px",
            fontWeight: "700",
            color: "#ff3b3b"
          }}
        >
          ✕
        </span>
      </div>

      {/* CONTENT */}
      <div className="qb-cart-content">
        {restaurants.length === 0 ? (
          <p style={{ opacity: 0.7, marginTop: 20 }}>Your cart is empty.</p>
        ) : (
          restaurants.map((rest) => (
            <div key={rest.id}>
              <h3 style={{ margin: "10px 0", fontWeight: "700" }}>
                {rest.name}
              </h3>

              {rest.items.map((item) => (
                <div key={item.id} className="qb-cart-item">

                  {/* NAME & PRICE */}
                  <div>
                    <strong>{item.name}</strong>
                    <p style={{ fontSize: 13, opacity: 0.7 }}>
                      ₹{item.price} × {item.qty}
                    </p>
                  </div>

                  {/* QUANTITY CONTROLS */}
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <button
                      className="qb-qty-btn"
                      onClick={() =>
                        updateQuantity(rest.id, item, item.qty - 1)
                      }
                    >
                      -
                    </button>

                    <span className="qb-qty-value">{item.qty}</span>

                    <button
                      className="qb-qty-btn"
                      onClick={() =>
                        updateQuantity(rest.id, item, item.qty + 1)
                      }
                    >
                      +
                    </button>

                    <span
                      className="qb-cart-remove"
                      onClick={() => removeItem(rest.id, item)}
                    >
                      🗑️
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ))
        )}
      </div>

      {/* SUMMARY */}
      <div className="qb-cart-summary">
        <div className="qb-summary-row">
          <span>Subtotal</span>
          <span>₹{cart.grandTotals.itemsTotal}</span>
        </div>

        <div className="qb-summary-row">
          <span>Delivery Fee</span>
          <span>₹20</span>
        </div>

        <div className="qb-summary-row">
          <span>Taxes</span>
          <span>₹{cart.grandTotals.taxes}</span>
        </div>

        <hr />

        <div className="qb-summary-total">
          <span>Total</span>
          <span>₹{cart.grandTotals.total}</span>
        </div>

        <button
          className="qb-checkout-btn"
          onClick={() => (window.location.href = "/checkout")}
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default CartDrawer;
