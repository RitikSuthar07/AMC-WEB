import React from "react";
import { historyTimeline } from "../data/homeData";

export default function HistorySection() {
  return (
    <div className="section">
      <div className="container">
        <div className="flex" style={{ marginBottom: "3em" }}>
          <div className="left-text-block">
            <h2>Our rich history</h2>
            <p>
              The history of AMC Institutions is a fascinating tale of growth, innovation, and excellence. From its humble beginnings in 1999, the college has come a long way in establishing itself as one of the leading institutions for engineering education in the region. With a strong emphasis on providing industry-relevant education, the college has constantly evolved its curriculum to keep pace with the changing needs of the industry.
            </p>
          </div>
          <div>
            <img
              src="https://cdn.prod.website-files.com/60d4da451b637b31ff311705/6854f0bec8373e346f290811_60d4e08801e900628ad60046_im1.jpg"
              alt=""
              loading="lazy"
              style={{ maxWidth: 420, width: "100%", borderRadius: 8 }}
            />
            <blockquote style={{ fontStyle: "italic", margin: "1.5em 0 1em", color: "#555" }}>
              "Miracles start to happen when you give as much energy to your dreams as you do to your fears" - Gautama Buddha
            </blockquote>
            <a href="#" className="button w-inline-block">
              <div className="button-wrapper">
                <div>About Us</div>
              </div>
            </a>
          </div>
        </div>

        {/* Timeline */}
        <div style={{ borderLeft: "3px solid #0E6BA8", paddingLeft: "2em", marginLeft: "1em" }}>
          {historyTimeline.map((item, i) => (
            <div key={i} style={{ position: "relative", marginBottom: "2em" }}>
              <div style={{
                position: "absolute", left: "-2.65em", top: 4,
                width: 14, height: 14, borderRadius: "50%",
                background: "#0E6BA8", border: "2px solid #fff", boxShadow: "0 0 0 2px #0E6BA8"
              }} />
              <div style={{ fontWeight: 700, color: "#0E6BA8", fontSize: "1.05em" }}>{item.year}</div>
              <div style={{ fontWeight: 600, marginTop: 4 }}>{item.title}</div>
              {item.subtitle && <p style={{ color: "#555", margin: "0.4em 0 0" }}>{item.subtitle}</p>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
