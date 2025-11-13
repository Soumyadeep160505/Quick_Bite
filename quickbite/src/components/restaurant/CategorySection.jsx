import React from "react";
import MenuItem from "./MenuItem";

const CategorySection = ({ title, items, restaurant }) => {
  return (
    <div className="qb-category-section">
      
      {/* Category Title */}
      <h3 className="qb-category-title">{title}</h3>

      {/* Items */}
      <div className="qb-category-items">
        {items && items.length > 0 ? (
          items.map((item) => (
            <MenuItem
              key={item.id}
              item={item}
              restaurant={restaurant}
            />
          ))
        ) : (
          <p style={{ opacity: 0.7, marginTop: 10 }}>
            No items available.
          </p>
        )}
      </div>
    </div>
  );
};

export default CategorySection;
