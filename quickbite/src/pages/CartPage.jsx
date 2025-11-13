// src/pages/CartPage.jsx

import React from "react";
import useCartStore from "../store/cartStore";
import { useNavigate } from "react-router-dom";

const CartPage = () => {
  const navigate = useNavigate();
  const { cart, updateQty, removeItem } = useCartStore();

  const restaurants = Object.values(cart.restaurants);

  return (
    <div className="qb-page" style={{ padding: "20px" }}>
      <h2 style={{ marginBottom: "20px" }}>Your Cart</h2>

      {restaurants.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {restaurants.map((rest) => (
            <div key={rest.id} style={{ marginBottom: "25px" }}>
              {/* ✅ Restaurant Name */}
              <h3 style={{ fontWeight: 700, marginBottom: "10px" }}>
                {rest.name}
              </h3>

              {/* ✅ Items inside restaurant */}
              {rest.items.map((item) => (
                <div
                  key={item.id}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "10px 0",
                    borderBottom: "1px solid #eee",
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 600 }}>{item.name}</div>
                    <div style={{ opacity: 0.7 }}>₹{item.price} × {item.qty}</div>
                  </div>

                  {/* ✅ Quantity Buttons */}
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <button
                      className="qb-qty-btn"
                      onClick={() => updateQty(rest.id, item.id, item.qty - 1)}
                    >
                      -
                    </button>

                    <span className="qb-qty-value">{item.qty}</span>

                    <button
                      className="qb-qty-btn"
                      onClick={() => updateQty(rest.id, item.id, item.qty + 1)}
                    >
                      +
                    </button>

                    <span
                      className="qb-cart-remove"
                      style={{ cursor: "pointer" }}
                      onClick={() => removeItem(rest.id, item.id)}
                    >
                      🗑️
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ))}

          {/* ✅ Total */}
          <h3 style={{ marginTop: 20, fontWeight: 700 }}>
            Total: ₹{cart.grandTotals.total}
          </h3>

          {/* ✅ Checkout Button */}
          <button
            className="qb-checkout-btn"
            style={{
              marginTop: "20px",
              padding: "12px 20px",
              width: "200px",
              borderRadius: "8px",
            }}
            onClick={() => navigate("/checkout")}
          >
            Proceed to Checkout
          </button>
        </>
      )}
    </div>
  );
};

export default CartPage;
