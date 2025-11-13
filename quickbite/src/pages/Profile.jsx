import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getUserProfile, logoutUser } from "../firebase/auth";
import axios from "axios";

const BACKEND_URL = "http://localhost:5000/api";

const Profile = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [ordersLoading, setOrdersLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    setProfile(getUserProfile());
    setLoading(false);
  }, [user]);

  useEffect(() => {
    const fetchOrders = async () => {
      if (!user) return;

      try {
        const token = await user.getIdToken();

        const res = await axios.get(`${BACKEND_URL}/order/history`, {
          headers: { Authorization: `Bearer ${token}` }
        });

        setOrders(res.data || []);
      } catch (err) {
        console.error("Order history error:", err);
      }

      setOrdersLoading(false);
    };

    fetchOrders();
  }, [user]);

  if (loading) return <p>Loading profile...</p>;

  return (
    <div className="qb-page">
      <h2 className="page-title">My Account</h2>

      {/* ✅ User Profile Card */}
      <div className="profile-card">
        <div className="profile-info">
          <h3>{profile.fullName}</h3>
          <p>{profile.email}</p>
        </div>

        <button
          className="logout-btn"
          onClick={async () => {
            await logoutUser();
            window.location.href = "/login";
          }}
        >
          Logout
        </button>
      </div>

      {/* ✅ Order History */}
      <h3 className="section-title">Order History</h3>

      {ordersLoading ? (
        <p>Loading orders...</p>
      ) : orders.length === 0 ? (
        <p>You have no previous orders.</p>
      ) : (
        <div style={{ marginTop: 20 }}>
          {orders.map((order) => (
            <div
              key={order.id}
              style={{
                background: "#fff",
                borderRadius: 14,
                padding: "18px 22px",
                marginBottom: 18,
                boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                border: "1px solid #f1d0d0"
              }}
            >
              {/* Order Header */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: 10,
                  fontWeight: 700,
                  fontSize: 16
                }}
              >
                <span>Order ID: {order.id}</span>
                <span style={{ color: "#e63946" }}>₹{order.amount}</span>
              </div>

              {/* Items */}
              <div style={{ marginTop: 10 }}>
                <strong>Items:</strong>
                <ul style={{ marginTop: 8, paddingLeft: 18 }}>
                  {order.items.map((item, i) => (
                    <li
                      key={i}
                      style={{
                        fontSize: 14,
                        marginBottom: 4,
                        lineHeight: 1.4
                      }}
                    >
                      {item.name} × {item.qty} — ₹{item.price}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Date */}
              <div
                style={{
                  marginTop: 12,
                  fontSize: 13,
                  opacity: 0.7
                }}
              >
                {new Date(order.createdAt).toLocaleString()}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Profile;
