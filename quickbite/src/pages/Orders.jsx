import React, { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

const BACKEND_URL = "http://localhost:5000/api";

const Orders = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadOrders = async () => {
      if (!user) return;

      try {
        const token = await user.getIdToken();
        const res = await axios.get(`${BACKEND_URL}/order/history`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        setOrders(res.data || []);
      } catch (err) {
        console.error("Order page load error:", err);
      }

      setLoading(false);
    };

    loadOrders();
  }, [user]);

  if (loading)
    return (
      <p style={{ padding: 20, fontSize: 16 }}>Loading your orders...</p>
    );

  return (
    <div className="qb-page" style={{ paddingBottom: 80 }}>
      <h2 className="page-title">My Orders</h2>

      {orders.length === 0 ? (
        <p style={{ marginTop: 20, fontSize: 16 }}>
          You have no orders yet.
        </p>
      ) : (
        <div style={{ marginTop: 20 }}>
          {orders.map((order, index) => (
            <div
              key={order.id}
              className="order-card"
              style={{
                background: "#fff",
                borderRadius: 16,
                padding: "22px 26px",
                marginBottom: 22,
                boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
                border: "1px solid #f1d0d0",
                animation: "fadeInUp 0.4s ease",
                animationDelay: `${index * 80}ms`,
                animationFillMode: "both",
              }}
            >
              {/* Header — ID + Price */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: 10,
                }}
              >
                <h3 style={{ margin: 0, fontSize: 17, fontWeight: 700 }}>
                  Order ID: {order.id}
                </h3>

                <span
                  style={{
                    fontWeight: 700,
                    fontSize: 17,
                    color: "#e63946",
                  }}
                >
                  ₹{order.amount}
                </span>
              </div>

              {/* Items */}
              <div style={{ marginTop: 10 }}>
                <strong style={{ fontSize: 15 }}>Items:</strong>
                <ul style={{ marginTop: 6, paddingLeft: 20 }}>
                  {order.items.map((item, i) => (
                    <li
                      key={i}
                      style={{
                        fontSize: 14,
                        marginBottom: 4,
                      }}
                    >
                      {item.name} × {item.qty} — ₹{item.price}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Date */}
              <p
                style={{
                  marginTop: 12,
                  fontSize: 13,
                  opacity: 0.7,
                }}
              >
                {new Date(order.createdAt).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
