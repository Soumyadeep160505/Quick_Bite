import React from "react";
import { useParams } from "react-router-dom";

import DUMMY_RESTAURANTS from "../../constants/dummyRestaurants";
import DUMMY_MENU from "../../constants/dummyMenu";

import RestaurantInfo from "../../components/restaurant/RestaurantInfo";
import CategorySection from "../../components/restaurant/CategorySection";

const RestaurantPage = () => {
  const { id } = useParams();

  const restaurant = DUMMY_RESTAURANTS.find((r) => r.id === id);
  const menu = DUMMY_MENU[id];

  if (!restaurant) return <p>Restaurant not found.</p>;

  return (
    <div className="qb-page restaurant-page">

      {/* Fade-in container */}
      <div className="restaurant-fade">
        <RestaurantInfo restaurant={restaurant} />

        {/* Menu Sections */}
        {menu ? (
          Object.keys(menu).map((category, index) => (
            <div
              key={category}
              className="restaurant-category-wrapper"
              style={{ animationDelay: `${index * 120}ms` }}
            >
              <CategorySection
                title={category}
                items={menu[category]}
                restaurant={restaurant}
              />
            </div>
          ))
        ) : (
          <p>No menu available.</p>
        )}
      </div>
    </div>
  );
};

export default RestaurantPage;
