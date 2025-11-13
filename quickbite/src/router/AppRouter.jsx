// ✅ src/router/AppRouter.jsx

import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Layout
import Header from "../components/layout/Header";
import Navbar from "../components/layout/Navbar";
import CartDrawer from "../components/cart/CartDrawer";

// Auth Pages
import Login from "../pages/auth/Login";
import Signup from "../pages/auth/Signup";

// Pages
import Home from "../pages/Home";
import Explore from "../pages/Explore";
import RestaurantPage from "../pages/Restaurant";
import Checkout from "../pages/Checkout";
import GroupOrderPage from "../pages/GroupOrder";
import OrderStatus from "../pages/OrderStatus";
import Profile from "../pages/Profile";
import OrderSuccess from "../pages/OrderSuccess";
import CartPage from "../pages/CartPage";
import Orders from "../pages/Orders";   // ✅ Added

// Protected Route
import ProtectedRoute from "./ProtectedRoute";

const AppRouter = () => {
  return (
    <BrowserRouter>

      <Header />
      <CartDrawer />

      <main className="qb-main">
        <Routes>

          {/* ✅ Public */}
          <Route path="/" element={<Home />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/restaurant/:id" element={<RestaurantPage />} />
          <Route path="/cart" element={<CartPage />} />

          {/* ✅ Auth */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* ✅ Protected */}
          <Route
            path="/checkout"
            element={
              <ProtectedRoute>
                <Checkout />
              </ProtectedRoute>
            }
          />

          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />

          <Route
            path="/orders"
            element={
              <ProtectedRoute>
                <Orders />
              </ProtectedRoute>
            }
          />

          <Route
            path="/group-order"
            element={
              <ProtectedRoute>
                <GroupOrderPage />
              </ProtectedRoute>
            }
          />

          {/* ✅ Stripe */}
          <Route path="/order-success" element={<OrderSuccess />} />

          <Route path="/order-status" element={<OrderStatus />} />
        </Routes>
      </main>

      <Navbar />
    </BrowserRouter>
  );
};

export default AppRouter;
