import React from "react";
import { NavLink } from "react-router-dom";
import cartStore from "../../store/cartStore";

const Navbar = () => {
  const cart = cartStore((state) => state.cart);

  // ✅ collect all items from all restaurants
  const allItems = Object.values(cart.restaurants).flatMap(
    (rest) => rest.items
  );

  // ✅ sum quantities: qty (not quantity)
  const totalCount = allItems.reduce((acc, item) => acc + item.qty, 0);

  return (
    <nav className="qb-navbar">

      {/* Home */}
      <NavLink
        to="/"
        className={({ isActive }) =>
          `qb-nav-item ${isActive ? "active-nav" : ""}`
        }
      >
        <div>🏠</div>
        <span>Home</span>
      </NavLink>

      {/* Explore */}
      <NavLink
        to="/explore"
        className={({ isActive }) =>
          `qb-nav-item ${isActive ? "active-nav" : ""}`
        }
      >
        <div>🍽️</div>
        <span>Explore</span>
      </NavLink>

      {/* Orders */}
      <NavLink
        to="/orders"
        className={({ isActive }) =>
          `qb-nav-item ${isActive ? "active-nav" : ""}`
        }
      >
        <div>📦</div>
        <span>Orders</span>
      </NavLink>

      {/* Cart */}
      <NavLink
        to="/cart"
        className={({ isActive }) =>
          `qb-nav-item ${isActive ? "active-nav" : ""}`
        }
        style={{ position: "relative" }}
      >
        <div>🛒</div>
        <span>Cart</span>

        {totalCount > 0 && (
          <span className="qb-nav-cart-count">{totalCount}</span>
        )}
      </NavLink>
    </nav>
  );
};

export default Navbar;
