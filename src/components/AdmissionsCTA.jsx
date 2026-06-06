import React, { useState } from "react";

export default function AdmissionsCTA({ onOpenBook }) {
  return (
    <div className="section is--blue" style={{ position: "relative", overflow: "hidden" }}>
      <div className="container">
        <div className="flex" style={{ alignItems: "center", gap: "3em" }}>
          <div className="left-text-block">
            <h3 style={{ color: "#fff" }}>Admissions for 2025 are now open!</h3>
            <p className="is--white-p">The future is calling. Harness your curiosity and learn about the world - and yourself.</p>
            <div style={{ display: "flex", gap: "1em", flexWrap: "wrap", marginTop: "1.5em" }}>
              <a href="#" className="button w-inline-block">
                <div className="button-wrapper"><div>Apply Now</div></div>
              </a>
              <button
                onClick={onOpenBook}
                className="button is--white w-button"
                style={{ cursor: "pointer", border: "none" }}
              >
                Download Prospectus
              </button>
            </div>
          </div>
          <div style={{ flex: "0 0 auto" }}>
            <img
              src="https://cdn.prod.website-files.com/60d4da451b637b31ff311705/628ccaa76518035b350348bc_admissions-min.jpg"
              alt=""
              loading="lazy"
              style={{ maxWidth: 380, width: "100%", borderRadius: 8 }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
