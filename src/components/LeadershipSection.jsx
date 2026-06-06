import React from "react";
import { leadership, peopleTeam } from "../data/homeData";

const FB = "https://cdn.prod.website-files.com/60d4da451b637b31ff311705/60d604c1f620853a9daeee86_facebook-blue.svg";
const TW = "https://cdn.prod.website-files.com/60d4da451b637b31ff311705/60d604c1a1ffd7cf604e0b5e_twitter-blue.svg";
const LI = "https://cdn.prod.website-files.com/60d4da451b637b31ff311705/60d604c117d5f6c3b5d58d8c_linkedin-blue.svg";

function PersonCard({ person }) {
  return (
    <div style={{ textAlign: "center" }}>
      <img
        src={person.image}
        alt={person.name}
        loading="lazy"
        style={{ width: "100%", maxWidth: 240, height: 270, objectFit: "cover", objectPosition: "top", borderRadius: 4, display: "block", margin: "0 auto" }}
      />
      {person.title && <div style={{ color: "#888", fontSize: "0.85em", marginTop: "0.75em" }}>{person.title}</div>}
      <div style={{ fontWeight: 700, marginTop: "0.25em", letterSpacing: "0.03em" }}>{person.name}</div>
      <div style={{ display: "flex", justifyContent: "center", gap: "0.5em", marginTop: "0.5em" }}>
        <a href="#"><img src={FB} alt="Facebook" style={{ width: 18 }} /></a>
        <a href="#"><img src={TW} alt="Twitter" style={{ width: 18 }} /></a>
        <a href="#"><img src={LI} alt="LinkedIn" style={{ width: 18 }} /></a>
      </div>
    </div>
  );
}

export default function LeadershipSection() {
  return (
    <>
      {/* Leadership */}
      <div className="section">
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "2em" }}>
            {leadership.map((p, i) => (
              <PersonCard key={i} person={p} />
            ))}
          </div>
        </div>
      </div>

      {/* People behind university */}
      <div className="section">
        <div className="container">
          <h2>People behind  university</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "2em", marginTop: "2em" }}>
            {peopleTeam.map((p, i) => (
              <PersonCard key={i} person={p} />
            ))}
          </div>
          <div style={{ marginTop: "2em" }}>
            <a href="#" className="button w-inline-block">
              <div className="button-wrapper"><div>Leadership Team</div></div>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
