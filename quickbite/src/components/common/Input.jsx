import React from "react";

const Input = ({
  label,
  type = "text",
  value,
  onChange,
  placeholder = "",
  className = "",
}) => {
  return (
    <div className="qb-input-wrapper">
      {label && <label className="qb-input-label">{label}</label>}
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        className={`qb-input ${className}`}
      />
    </div>
  );
};

export default Input;
