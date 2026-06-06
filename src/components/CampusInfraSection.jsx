import React from "react";

export default function CampusInfraSection() {
  return (
    <div className="section">
      <div className="container">
        <h2>Campus Infrastructure &amp; Amenties</h2>
        <div style={{ position: "relative", paddingBottom: "56.25%", height: 0, margin: "2em 0" }}>
          <iframe
            src="https://www.youtube.com/embed/KCE1UaeDmrM?feature=oembed"
            title="AMC Campus"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", borderRadius: 8 }}
          />
        </div>
        <div style={{ display: "flex", gap: "1em", flexWrap: "wrap", marginTop: "1.5em" }}>
          <a href="#" className="button w-inline-block">
            <div className="button-wrapper"><div>View Gallery</div></div>
          </a>
          <a href="#" className="button w-inline-block">
            <div className="button-wrapper"><div>Take the 360° Tour</div></div>
          </a>
        </div>
      </div>
    </div>
  );
}
