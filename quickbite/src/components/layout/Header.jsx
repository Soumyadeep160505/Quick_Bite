// src/components/layout/Header.jsx

import React from "react";
import { Link } from "react-router-dom";
import cartStore from "../../store/cartStore";
import { useAuth } from "../../context/AuthContext";

const Header = () => {
  const { user } = useAuth();

  const cartItems = cartStore.getState().getItems() || [];
  const totalCount = cartItems.reduce((acc, item) => acc + item.qty, 0);

  return (
    <header className="qb-header">

      <Link to="/" className="qb-logo">QuickBite</Link>

      <input
        type="text"
        className="qb-search-input"
        placeholder="Search dishes or restaurants..."
      />

      {/* ✅ Account Icon */}
      <Link to={user ? "/profile" : "/login"} className="qb-account-icon">
        👤
      </Link>

      {/* ✅ Cart */}
      <Link to="/cart" className="qb-cart-icon">
        🛒
        {totalCount > 0 && <span className="qb-cart-count">{totalCount}</span>}
      </Link>
    </header>
  );
};

export default Header;   // ✅ VERY IMPORTANT
