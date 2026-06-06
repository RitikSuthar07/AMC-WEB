// src/components/InstitutionsSection.jsx
import React from "react";
import { institutions } from "../data/homeData";

/* =========================================================
   Arrow icon (from your original code)
   ========================================================= */
const ArrowIcon = () => (
  <svg
    width="1.1em"
    height="1.1em"
    viewBox="0 0 22 21"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M11.9396 0.0415039L9.32983 2.63384L14.9912 8.29517H0V11.9545H14.9912L9.32983 17.6158L11.9396 20.2082L22 10.1248L11.9396 0.0415039Z"
      fill="CurrentColor"
    />
  </svg>
);

/* =========================================================
   Single institution card — photo + blue tint + big text
   ========================================================= */
function InstitutionCard({ name, image }) {
  return (
    <div
      style={{
        position: "relative",
        borderRadius: 16,
        overflow: "hidden",
        minHeight: 420,
        cursor: "pointer",
        backgroundImage: `url(${image})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        isolation: "isolate",
      }}
    >
      {/* Blue tint overlay — matches the blue wash in Picture 1 */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "rgba(13, 31, 60, 0.65)",
          zIndex: 1,
        }}
      />

      {/* White institution name — big, centered, serif */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 2,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "32px 40px",
          textAlign: "center",
        }}
      >
        <h3
          style={{
            margin: 0,
            fontSize: "clamp(32px, 4.2vw, 64px)",
            fontWeight: 400,
            color: "#ffffff",
            fontFamily: 'Georgia, "Times New Roman", serif',
            lineHeight: 1.15,
            letterSpacing: "0.01em",
            textShadow: "0 2px 12px rgba(0,0,0,0.35)",
          }}
        >
          {name}
        </h3>
      </div>
    </div>
  );
}

/* =========================================================
   Main component
   ========================================================= */
export default function InstitutionsSection() {
  return (
    <section
      style={{
        width: "100%",
        backgroundColor: "#0d1f3c",
        padding: "64px 24px",
      }}
    >
      <div style={{ maxWidth: 1400, margin: "0 auto" }}>
        {/* Heading */}
        <h2
          style={{
            margin: "0 0 48px 0",
            fontSize: "clamp(40px, 6vw, 96px)",
            fontWeight: 400,
            color: "#ffffff",
            fontFamily: 'Georgia, "Times New Roman", serif',
            lineHeight: 1,
            letterSpacing: "-0.01em",
            textAlign: "center",
            
          }}
        >
          Our Institutions
        </h2>

        {/* Two cards side by side */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
            gap: 24,
          }}
        >
          {institutions.map((inst, i) => (
            <InstitutionCard key={i} name={inst.name} image={inst.image} />
          ))}
        </div>
      </div>
    </section>
  );
}