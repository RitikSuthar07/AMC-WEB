import React, { useState } from "react";

export default function ApplyPopup({ onClose }) {
  return (
    <div className="apply-popup" style={{ display: "block", opacity: 1 }}>
      <div className="book-popup-wrapper">
        <div className="popup-text-wrapper">
          <div className="popup-heading">Choose AMC University</div>
          <p className="is--blue-p">Pulvinar enim morbi enim risus.</p>
        </div>
        <div className="popup-flex">
          <div className="popup-card">
            <div className="popup-card-text-wrapper">
              <div className="popup-heading is--white">AMC Engineering college</div>
              <p>Pulvinar enim morbi enim risus.</p>
            </div>
            <a href="#" className="button is--white w-button">Apply Now</a>
          </div>
          <div className="popup-card is--2">
            <div className="popup-card-text-wrapper">
              <div className="popup-heading is--white">AMC Management college</div>
              <p>Pulvinar enim morbi enim risus.</p>
            </div>
            <a href="#" className="button is--white w-button">Apply Now</a>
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
