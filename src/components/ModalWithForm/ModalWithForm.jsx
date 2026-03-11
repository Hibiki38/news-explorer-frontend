import React from "react";
import "./ModalWithForm.css";

function ModalWithForm({ onClose, title, children, onSubmit }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          &times;
        </button>
        <h2 className="modal-title">{title}</h2>
        <form onSubmit={onSubmit}>
          {children}
          <button type="submit" className="modal-submit">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}

export default ModalWithForm;
