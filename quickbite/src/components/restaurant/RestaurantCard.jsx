import React from "react";
import { Link } from "react-router-dom";

const RestaurantCard = ({ restaurant }) => {
  return (
    <Link to={`/restaurant/${restaurant.id}`} className="qb-restaurant-card">
      
      {/* Top Image */}
      <div className="qb-restaurant-image">
        <img src={restaurant.image} alt={restaurant.name} />
      </div>

      {/* Info Section */}
      <div className="qb-restaurant-info">
        <h3>{restaurant.name}</h3>

        <p className="qb-restaurant-cuisines">
          {restaurant.cuisines.join(", ")}
        </p>

        <div className="qb-restaurant-meta">
          <span>⭐ {restaurant.rating}</span>
          <span>•</span>
          <span>{restaurant.deliveryTime} mins</span>
          <span>•</span>
          <span>₹{restaurant.priceForTwo} for two</span>
        </div>

        {restaurant.offer && (
          <div className="qb-restaurant-offer">{restaurant.offer}</div>
        )}
      </div>

    </Link>
  );
};

export default RestaurantCard;
