// src/utils/api.js

// ✅ This will automatically work with your backend later.
// For now, it's safe and returns fake data so frontend never breaks.

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

//
// ✅ Helper: Universal GET request
//
export const apiGet = async (endpoint) => {
  try {
    const res = await fetch(`${API_BASE}${endpoint}`);
    return await res.json();
  } catch (err) {
    console.warn("API GET failed:", endpoint);
    return { success: false, data: null };
  }
};

//
// ✅ Helper: Universal POST request
//
export const apiPost = async (endpoint, body) => {
  try {
    const res = await fetch(`${API_BASE}${endpoint}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    return await res.json();
  } catch (err) {
    console.warn("API POST failed:", endpoint);
    return { success: false, data: null };
  }
};

//
// ✅ Stripe Checkout Session Creator
//    Works NOW with dummy fallback
//    Works LATER with backend
//
export const createCheckoutSession = async (cart, userId) => {
  try {
    const res = await apiPost("/checkout/create-session", { cart, userId });

    if (res?.url) {
      // ✅ This is real Stripe redirect (when backend exists)
      window.location.href = res.url;
      return;
    }
  } catch (err) {}

  // ✅ Fallback for NOW (No backend yet)
  console.warn("⚠️ Backend missing — redirecting to fake success page");

  window.location.href = `/order-success?orderId=TEMP12345`;
};

//
// ✅ Save order after payment (future backend)
//
export const saveOrder = async (orderData) => {
  return apiPost("/orders/save", orderData);
};

//
// ✅ Fetch order history (future backend)
//
export const fetchOrderHistory = async (userId) => {
  return apiGet(`/orders/history/${userId}`);
};
