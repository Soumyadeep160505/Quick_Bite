import React from "react";
import DUMMY_RESTAURANTS from "../../constants/dummyRestaurants";
import RestaurantCard from "../../components/restaurant/RestaurantCard";

const Explore = () => {
  return (
    <div className="qb-page explore-page">
      
      {/* Page Header */}
      <div className="explore-header">
        <h1 className="explore-title">Restaurants Near You</h1>
        <p className="explore-subtitle">Find great food from top-rated places</p>
      </div>

      {/* List of Restaurants */}
      <div className="qb-restaurant-grid">
        {DUMMY_RESTAURANTS.map((restaurant, index) => (
          <div
            key={restaurant.id}
            style={{ animationDelay: `${index * 100}ms` }}
            className="explore-fade"
          >
            <RestaurantCard restaurant={restaurant} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Explore;
