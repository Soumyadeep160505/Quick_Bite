import React from "react";
import useCartStore from "../../store/cartStore";

const MenuItem = ({ item, restaurant }) => {
  const { addItem } = useCartStore();

  return (
    <div className="qb-menu-item">
      {/* TEXT BLOCK */}
      <div className="qb-menu-details">
        <h4>{item.name}</h4>

        {item.description && (
          <p className="qb-menu-desc">{item.description}</p>
        )}

        <p className="qb-menu-price">₹{item.price}</p>

        {/* ADD BUTTON */}
        <button
          className="qb-add-btn"
          onClick={() => addItem(restaurant.id, item, restaurant)}
        >
          Add
        </button>
      </div>
    </div>
  );
};

export default MenuItem;
