import React, { useState } from "react";

export default function BookPopup({ onClose }) {
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(true);
  };

  return (
    <div className="book-popup" style={{ display: "block", opacity: 1 }}>
      <div className="book-popup-wrapper">
        <div className="w-layout-grid grid-popup">
          <img
            src="https://cdn.prod.website-files.com/60d4da451b637b31ff311705/60d8c67930047bc6e2de4307_prospectus.jpg"
            loading="lazy"
            alt=""
            className="prospectus-img"
          />
          <div>
            <div className="popup-heading">Download prospectus</div>
            <div className="popup-form w-form">
              {!success ? (
                <form onSubmit={handleSubmit}>
                  <label htmlFor="First-name" className="form-label is--blue">Full name:</label>
                  <div className="name-form-wrapper">
                    <input
                      className="form-field is--margin is--popup w-input"
                      maxLength="256"
                      name="First-name"
                      placeholder="First name"
                      type="text"
                      id="First-name"
                      required
                    />
                    <input
                      className="form-field is--popup w-input"
                      maxLength="256"
                      name="Last-Name"
                      placeholder="Last Name"
                      type="text"
                      id="Last-Name"
                      required
                    />
                  </div>
                  <label htmlFor="Email-3" className="form-label is--blue">Email:</label>
                  <div className="form-button-field-wrapper is--no-margin">
                    <input
                      className="form-field is--popup w-input"
                      maxLength="256"
                      name="Email-3"
                      placeholder="Enter your email"
                      type="email"
                      id="Email-3"
                      required
                    />
                    <button type="submit" className="button is--white is--form w-button">Download</button>
                  </div>
                </form>
              ) : (
                <div className="sucess-message w-form-done">
                  <div>Thank you! Your submission has been received!</div>
                </div>
              )}
            </div>
          </div>
        </div>
        <img
          src="https://cdn.prod.website-files.com/60d4da451b637b31ff311705/60d8c71930047beffade46c0_popup-close.svg"
          loading="lazy"
          alt=""
          className="popup-close-button"
          onClick={onClose}
          style={{ cursor: "pointer" }}
        />
      </div>
    </div>
  );
}
