import React from "react";
import useCartStore from "../../store/cartStore";
import { useNavigate } from "react-router-dom";

const CartSummary = () => {
  const { cart } = useCartStore();
  const navigate = useNavigate();

  const totals = cart.grandTotals;

  if (!totals || totals.total === 0) return null;

  return (
    <div className="qb-cart-summary">
      <div className="qb-summary-row">
        <span>Items Total</span>
        <span>₹{totals.itemsTotal}</span>
      </div>

      <div className="qb-summary-row">
        <span>Delivery Fees</span>
        <span>₹{totals.feesTotal}</span>
      </div>

      <div className="qb-summary-row">
        <span>Taxes</span>
        <span>₹{totals.taxes}</span>
      </div>

      {totals.discount > 0 && (
        <div className="qb-summary-row discount">
          <span>Discount</span>
          <span>-₹{totals.discount}</span>
        </div>
      )}

      <div className="qb-summary-total">
        <span>Total</span>
        <span>₹{totals.total}</span>
      </div>

      <button
        className="qb-checkout-btn"
        onClick={() => navigate("/checkout")}
      >
        Proceed to Checkout
      </button>
    </div>
  );
};

export default CartSummary;
