// src/pages/Home.jsx

import React from "react";
import { Link, useNavigate } from "react-router-dom";
import CUISINES from "../../constants/cuisines";
import DUMMY_RESTAURANTS from "../../constants/dummyRestaurants";

const Home = () => {
  const navigate = useNavigate();

  const deals = DUMMY_RESTAURANTS.filter((r) => r.isDeal);
  const topRated = DUMMY_RESTAURANTS.filter((r) => r.isTopRated);
  const trending = DUMMY_RESTAURANTS.filter((r) => r.isTrending);
  const budget = DUMMY_RESTAURANTS.filter((r) => r.priceForTwo <= 250);

  const renderRestaurantRow = (title, data) => (
    <div className="home-row">
      <h2 className="home-section-title">{title}</h2>

      <div className="home-card-row">
        {data.map((rest) => (
          <div
            key={rest.id}
            className="home-card"
            onClick={() => navigate(`/restaurant/${rest.id}`)}
          >
            <img src={rest.image} alt={rest.name} className="home-card-img" />

            <div className="home-card-info">
              <h3 className="home-card-name">{rest.name}</h3>
              <p className="home-card-sub">{rest.cuisines.join(", ")}</p>

              <div className="home-card-meta">
                <span>⭐ {rest.rating}</span>
                <span>{rest.deliveryTime} mins</span>
                <span>₹{rest.priceForTwo} for two</span>
              </div>

              {rest.offer && (
                <div className="home-card-offer">{rest.offer}</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="qb-page home-page">

      {/* HERO */}
      <div className="home-hero">
        <h1 className="home-title">QuickBite</h1>
        <p className="home-tagline">Delicious meals delivered fast.</p>
      </div>

      {/* CUISINES */}
      <h2 className="home-section-title">Explore Cuisines</h2>
      <div className="qb-cuisine-list">
        {CUISINES.map((cuisine, index) => (
          <div
            key={cuisine}
            className="qb-cuisine-card"
            style={{ animationDelay: `${index * 80}ms` }}
          >
            {cuisine}
          </div>
        ))}
      </div>

      {/* CURATED */}
      <h2 className="home-section-title">Curated For You</h2>
      <div className="qb-sectioncard-list">
        <div className="qb-sectioncard good-food">
          <div className="qb-sectioncard-title">Good Food</div>
          <div className="qb-sectioncard-description">
            Nutritious and satisfying picks for every taste.
          </div>
        </div>
        <div className="qb-sectioncard premium-dishes">
          <div className="qb-sectioncard-title">Premium Dishes</div>
          <div className="qb-sectioncard-description">
            Gourmet meals for special cravings.
          </div>
        </div>
        <div className="qb-sectioncard best-sellers">
          <div className="qb-sectioncard-title">Best Seller</div>
          <div className="qb-sectioncard-description">
            Loved by thousands—grab the favorites!
          </div>
        </div>
        <div className="qb-sectioncard quick-bites">
          <div className="qb-sectioncard-title">Quick Bites</div>
          <div className="qb-sectioncard-description">
            Light and tasty options, ready in minutes.
          </div>
        </div>
      </div>

      {/* ✅ NEW SECTIONS WITH REAL RESTAURANTS */}
      {renderRestaurantRow("Great Deals Near You", deals)}
      {renderRestaurantRow("Top Rated Picks", topRated)}
      {renderRestaurantRow("Trending Now", trending)}
      {renderRestaurantRow("Budget Friendly", budget)}

      {/* Explore More */}
      <Link to="/explore" className="qb-explore-btn">
        Browse Restaurants →
      </Link>
    </div>
  );
};

export default Home;
