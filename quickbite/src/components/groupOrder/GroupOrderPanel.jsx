import React from "react";
import ParticipantList from "./ParticipantList";
import InviteLink from "./InviteLink";
import useGroupOrderStore from "../../store/groupOrderStore";
import useCartStore from "../../store/cartStore";

const GroupOrderPanel = () => {
  const {
    participants,
    hostId,
    status,
    lockOrder,
    unlockOrder
  } = useGroupOrderStore();

  const { cart } = useCartStore();

  const isHost = () => {
    const userId = localStorage.getItem("qb_user_id");
    return userId === hostId;
  };

  return (
    <div className="qb-group-order-panel">
      <h2>Group Order</h2>

      <InviteLink />

      <ParticipantList participants={participants} />

      <div className="qb-group-status">
        <p>Status: <strong>{status.toUpperCase()}</strong></p>
      </div>

      {isHost() && (
        <div className="qb-group-actions">
          {status === "open" ? (
            <button className="qb-lock-btn" onClick={lockOrder}>
              Lock Order & Proceed
            </button>
          ) : (
            <button className="qb-unlock-btn" onClick={unlockOrder}>
              Unlock Order
            </button>
          )}
        </div>
      )}

      {status === "locked" && (
        <div className="qb-group-info">
          <p>The host has locked the order. No more changes allowed.</p>
        </div>
      )}
    </div>
  );
};

export default GroupOrderPanel;
