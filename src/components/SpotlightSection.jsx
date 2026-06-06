import React, { useState } from "react";
import { spotlightEvents } from "../data/homeData";

const ARROW_IMG = "https://cdn.prod.website-files.com/60d4da451b637b31ff311705/60d585950e6c77fbeed7c0b4_arrow-slider-right.svg";
const LINKEDIN_ICON = "https://cdn.prod.website-files.com/60d4da451b637b31ff311705/60d583a612e1d19b956826bd_linkedin.svg";
const INSTAGRAM_ICON = "https://cdn.prod.website-files.com/60d4da451b637b31ff311705/628a4ba31971aeafd0039ed6_instagram.svg";

const ITEMS_PER_PAGE = 3;

export default function SpotlightSection() {
  const [page, setPage] = useState(0);
  const totalPages = Math.ceil(spotlightEvents.length / ITEMS_PER_PAGE);
  const visible = spotlightEvents.slice(page * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE + ITEMS_PER_PAGE);

  const prev = () => setPage((p) => Math.max(0, p - 1));
  const next = () => setPage((p) => Math.min(totalPages - 1, p + 1));

  return (
    <div className="section is--blue position-relative" style={{ position: "relative" }}>
      <div className="container">
        <div className="w-dyn-list">
          <div role="list" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "2em" }}>
            {visible.map((event, i) => (
              <div key={i} role="listitem" style={{ background: "rgba(255,255,255,0.05)", borderRadius: 8, overflow: "hidden" }}>
                <div style={{ position: "relative" }}>
                  <img
                    src={event.image}
                    alt=""
                    loading="lazy"
                    style={{ width: "100%", height: 220, objectFit: "cover", display: "block" }}
                  />
                </div>
                <div style={{ padding: "1.5em" }}>
                  <div className="caption" style={{ color: "rgba(255,255,255,0.6)", marginBottom: "0.5em" }}>{event.category}</div>
                  <div style={{ fontWeight: 600, color: "#fff", fontSize: "1.1em", marginBottom: "0.5em" }}>{event.person}</div>
                  <p className="is--white-p" style={{ fontSize: "0.9em" }}>{event.description}</p>
                  <div style={{ display: "flex", gap: "0.75em", marginTop: "1em" }}>
                    <a href="#"><img src={LINKEDIN_ICON} alt="LinkedIn" style={{ width: 20, height: 20 }} /></a>
                    <a href={event.instagram} target="_blank" rel="noreferrer">
                      <img src={INSTAGRAM_ICON} alt="Instagram" style={{ width: 20, height: 20 }} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pagination arrows */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: "1em", marginTop: "2em" }}>
          <button
            onClick={prev}
            disabled={page === 0}
            style={{ background: "none", border: "none", cursor: page === 0 ? "default" : "pointer", opacity: page === 0 ? 0.3 : 1 }}
          >
            <img src={ARROW_IMG} alt="prev" style={{ transform: "rotate(180deg)", width: "2em", filter: "brightness(10)" }} />
          </button>
          <button
            onClick={next}
            disabled={page >= totalPages - 1}
            style={{ background: "none", border: "none", cursor: page >= totalPages - 1 ? "default" : "pointer", opacity: page >= totalPages - 1 ? 0.3 : 1 }}
          >
            <img src={ARROW_IMG} alt="next" style={{ width: "2em", filter: "brightness(10)" }} />
          </button>
        </div>
      </div>
    </div>
  );
}
