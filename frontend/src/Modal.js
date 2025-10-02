// Modal.js
import React from 'react';
import './css/Modal.css';

const Modal = ({ show, onClose, title, fields, onSubmit }) => {
  if (!show) return null;

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>{title}</h3>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit(e);
          }}
        >
          <div className="form-row">
            {fields.map((field, index) => (
              <div key={field.name} className="form-group">
                <label>{field.label}</label>
                <input
                  type={field.type || "text"}
                  name={field.name}
                  required
                  placeholder={field.placeholder}
                />
              </div>
            ))}
          </div>
          <button type="submit" className="submit-button">Submit</button>
          <button type="button" className="close-button" onClick={onClose}>
            Close
          </button>
        </form>
      </div>
    </div>
  );
};

export default Modal;
