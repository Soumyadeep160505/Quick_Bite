import React from "react";
import useCartStore from "../../store/cartStore";

const CartItem = ({ item, restaurantId }) => {
  const { updateQuantity, removeItem } = useCartStore();

  return (
    <div className="qb-cart-item">
      <div className="qb-cart-item-info">
        <h4>{item.name}</h4>

        {item.modifiers && item.modifiers.length > 0 && (
          <p className="qb-cart-modifiers">
            {item.modifiers.map((m) => m.name).join(", ")}
          </p>
        )}

        <p className="qb-cart-price">₹{item.linePrice}</p>
      </div>

      <div className="qb-cart-item-actions">
        <button
          className="qb-qty-btn"
          onClick={() => updateQuantity(restaurantId, item, item.qty - 1)}
        >
          -
        </button>

        <span className="qb-qty-value">{item.qty}</span>

        <button
          className="qb-qty-btn"
          onClick={() => updateQuantity(restaurantId, item, item.qty + 1)}
        >
          +
        </button>

        <span
          className="qb-cart-remove"
          onClick={() => removeItem(restaurantId, item)}
        >
          ×
        </span>
      </div>
    </div>
  );
};

export default CartItem;
