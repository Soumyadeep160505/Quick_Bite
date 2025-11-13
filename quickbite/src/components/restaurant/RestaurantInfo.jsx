import React from "react";

const RestaurantInfo = ({ restaurant }) => {
  return (
    <div className="qb-restinfo">

      {/* Name */}
      <h2>{restaurant.name}</h2>

      {/* Cuisines */}
      <p>{restaurant.cuisines.join(", ")}</p>

      {/* Address */}
      <p>{restaurant.address}</p>

      {/* Meta Row */}
      <div className="qb-restinfo-meta">
        <span>⭐ {restaurant.rating}</span>
        <span>•</span>
        <span>{restaurant.deliveryTime} mins</span>
        <span>•</span>
        <span>₹{restaurant.priceForTwo} for two</span>
      </div>

      {/* Offer (if any) */}
      {restaurant.offer && (
        <div
          style={{
            marginTop: "12px",
            background: "#ffe2e2",
            padding: "6px 10px",
            borderRadius: "6px",
            fontWeight: "600",
            color: "#ff3b3b",
            display: "inline-block",
            fontSize: "13px"
          }}
        >
          {restaurant.offer}
        </div>
      )}
    </div>
  );
};

export default RestaurantInfo;
