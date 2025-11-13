import React from "react";

const Modal = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null;

  return (
    <div className="qb-modal-overlay" onClick={onClose}>
      <div
        className="qb-modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="qb-modal-close" onClick={onClose}>
          ×
        </button>

        {children}
      </div>
    </div>
  );
};

export default Modal;
