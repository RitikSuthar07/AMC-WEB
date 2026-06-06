// PartnersSection.jsx — matches Picture 2 exactly

/* =========================================================
   LOGO COMPONENTS (inline styles — works everywhere)
   ========================================================= */

function HarvardLogo() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      {/* Harvard-style shield with cross + circles (matching Picture 2) */}
      <svg width="56" height="64" viewBox="0 0 56 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <clipPath id="shieldClip">
            <path d="M28 2 L2 10 V30 C2 46, 13, 58, 28 62 C43, 58, 54, 46, 54 30 V10 Z" />
          </clipPath>
        </defs>
        {/* Shield outline */}
        <path
          d="M28 2 L2 10 V30 C2 46, 13, 58, 28 62 C43, 58, 54, 46, 54 30 V10 Z"
          fill="#ffffff"
          stroke="#1a1a1a"
          strokeWidth="1.5"
        />
        {/* Inner red/white pattern clipped to shield shape */}
        <g clipPath="url(#shieldClip)">
          {/* Red top banner */}
          <rect x="4" y="16" width="48" height="7" fill="#A51C30" />
          <text x="28" y="22" textAnchor="middle" fill="#ffffff" fontSize="6" fontWeight="700" fontFamily="serif" letterSpacing="0.5">
            AVON KJS
          </text>

          {/* Cross pattern (black on white) */}
          <g stroke="#1a1a1a" strokeWidth="1.2" fill="none">
            <path d="M4 30 L54 30" />
            <path d="M28 30 L28 62" />
            {/* Diagonal cross-hatching */}
            <path d="M10 30 L28 45 L46 30" strokeWidth="1" />
            <path d="M16 30 L28 40 L40 30" strokeWidth="1" />
            <path d="M4 35 L28 55 L52 35" strokeWidth="1" />
          </g>
          {/* Small black dots in quarters */}
          <g fill="#1a1a1a">
            <circle cx="14" cy="38" r="2.2" />
            <circle cx="42" cy="38" r="2.2" />
            <circle cx="14" cy="50" r="2.2" />
            <circle cx="42" cy="50" r="2.2" />
            <circle cx="28" cy="50" r="2.2" fill="#A51C30" />
          </g>
        </g>
      </svg>

      <div style={{ lineHeight: 1.05 }}>
        <div style={{ fontSize: 15, fontWeight: 800, color: "#1a1a1a" }}>Harvard</div>
        <div style={{ fontSize: 15, fontWeight: 800, color: "#1a1a1a" }}>Business</div>
        <div style={{ fontSize: 15, fontWeight: 800, color: "#1a1a1a" }}>Publishing</div>
        <div style={{ fontSize: 15, fontWeight: 800, color: "#A51C30" }}>Education</div>
      </div>
    </div>
  );
}

function CourseraLogo() {
  return (
    <div style={{ lineHeight: 1 }}>
      <div style={{ fontSize: 44, fontWeight: 800, color: "#2d7dd2", letterSpacing: "-0.02em" }}>
        coursera
      </div>
      <div style={{ fontSize: 26, fontWeight: 300, color: "#1a3a6b", marginTop: 2, letterSpacing: "-0.02em" }}>
        for campus
      </div>
    </div>
  );
}

function TEDxLogo() {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
      <div style={{ display: "flex", alignItems: "baseline" }}>
        <span style={{ fontSize: 22, fontWeight: 900, color: "#e62b1e", letterSpacing: "-0.03em" }}>TED</span>
        <span style={{ fontSize: 12, fontWeight: 900, color: "#e62b1e" }}>x</span>
        <span style={{ fontSize: 22, fontWeight: 900, color: "#1a1a1a", letterSpacing: "-0.02em", marginLeft: 2 }}>AMC</span>
      </div>
      <span style={{ fontSize: 7, color: "#777", marginTop: -1, lineHeight: 1.1 }}>
        x = independently organized TED event
      </span>
    </div>
  );
}

function ACCALogo() {
  return (
    <div
      style={{
        backgroundColor: "#e62b1e",
        borderRadius: 2,
        padding: "14px 24px",
      }}
    >
      <span style={{ fontSize: 34, fontWeight: 900, color: "#ffffff", letterSpacing: "0.05em" }}>
        ACCA
      </span>
    </div>
  );
}

function IQALogo() {
  // Bold chunky purple "IQA" as in Picture 2
  return (
    <span
      style={{
        fontSize: 56,
        fontWeight: 900,
        color: "#6b2d8b",
        letterSpacing: "-0.02em",
        lineHeight: 1,
        fontFamily: 'Arial Black, Helvetica, sans-serif',
      }}
    >
      IQA
    </span>
  );
}

function ISDCLogo() {
  return (
    <span
      style={{
        fontSize: 36,
        fontWeight: 900,
        letterSpacing: "-0.02em",
        fontFamily: 'Arial Black, Helvetica, sans-serif',
      }}
    >
      <span style={{ color: "#1a3a6b" }}>IS</span>
      <span style={{ color: "#e62b1e" }}>DC</span>
    </span>
  );
}

function ToastmastersLogo() {
  // Globe with "TOASTMASTERS INTERNATIONAL" text around it (Picture 2 style)
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Outer blue ring */}
        <circle cx="30" cy="30" r="28" stroke="#003087" strokeWidth="2" fill="#ffffff" />
        {/* Gold dashed ring inside */}
        <circle cx="30" cy="30" r="26" stroke="#c8a000" strokeWidth="1.2" strokeDasharray="3 2" fill="none" />
        {/* Meridians */}
        <ellipse cx="30" cy="30" rx="12" ry="28" stroke="#003087" strokeWidth="1.2" fill="none" />
        <ellipse cx="30" cy="30" rx="6" ry="28" stroke="#003087" strokeWidth="1" fill="none" />
        {/* Parallels */}
        <line x1="2" y1="30" x2="58" y2="30" stroke="#003087" strokeWidth="1.2" />
        <line x1="8" y1="18" x2="52" y2="18" stroke="#003087" strokeWidth="1" />
        <line x1="8" y1="42" x2="52" y2="42" stroke="#003087" strokeWidth="1" />
        {/* Top text arc — TOASTMASTERS */}
        <defs>
          <path id="topArc" d="M 8,30 A 22,22 0 0,1 52,30" fill="none" />
          <path id="bottomArc" d="M 10,34 A 20,20 0 0,0 50,34" fill="none" />
        </defs>
        <text fontSize="6" fontWeight="700" fill="#003087" letterSpacing="1">
          <textPath href="#topArc" startOffset="50%" textAnchor="middle">
            TOASTMASTERS
          </textPath>
        </text>
        <text fontSize="5" fontWeight="700" fill="#003087" letterSpacing="1">
          <textPath href="#bottomArc" startOffset="50%" textAnchor="middle">
            INTERNATIONAL
          </textPath>
        </text>
      </svg>
    </div>
  );
}

function CMALogo() {
  return (
    <div
      style={{
        border: "1.5px solid #1a3a6b",
        padding: "6px 18px",
        borderRadius: 2,
      }}
    >
      <div style={{ display: "flex", alignItems: "flex-start" }}>
        <span
          style={{
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: "0.05em",
            lineHeight: 1,
            fontFamily: 'Georgia, serif',
            color: "transparent",
            background: "linear-gradient(180deg, #1a6b3a 0%, #1a6b3a 45%, #1a3a6b 55%, #1a3a6b 100%)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
          }}
        >
          CMA
        </span>
        <span style={{ fontSize: 10, color: "#1a3a6b", fontWeight: 700, marginTop: 2 }}>®</span>
      </div>
    </div>
  );
}

function DMILogo() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      {/* Green/gray crescent */}
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M22 4 A18 18 0 0 1 22 40"
          stroke="#45b97c"
          strokeWidth="6"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M22 4 A18 18 0 0 0 22 40"
          stroke="#d5d5d5"
          strokeWidth="6"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
      <div style={{ lineHeight: 1.15 }}>
        <div style={{ fontSize: 10, fontWeight: 700, color: "#2a7a4a", letterSpacing: "0.02em" }}>
          Digital
        </div>
        <div style={{ fontSize: 10, fontWeight: 700, color: "#2a7a4a", letterSpacing: "0.02em" }}>
          Marketing
        </div>
        <div style={{ fontSize: 10, fontWeight: 700, color: "#2a7a4a", letterSpacing: "0.02em" }}>
          Institute<sup style={{ fontSize: 7 }}>®</sup>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   DIVIDERS
   ========================================================= */

function VDivider({ color = "#c8c8c8" }) {
  return (
    <div
      style={{
        alignSelf: "stretch",
        width: 1,
        backgroundColor: color,
        minHeight: 60,
      }}
    />
  );
}

function HDivider() {
  return (
    <div style={{ width: "100%", height: 1, backgroundColor: "#e5e7eb" }} />
  );
}

/* =========================================================
   MAIN COMPONENT
   ========================================================= */

export default function PartnersSection() {
  return (
    <div
      style={{
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px 16px",
        backgroundColor: "#0d1f3c",
      }}
    >
      {/* Outer rounded card */}
      <div
        style={{
          width: "100%",
          maxWidth: 1400,
          minHeight: 240,
          borderRadius: 12,
          overflow: "hidden",
          display: "flex",
        }}
      >
        {/* LEFT PANEL — light blue */}
        <div
          style={{
            backgroundColor: "#c8e0f0",
            width: "44%",
            minWidth: 340,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 48,
            padding: "40px 32px",
            flexShrink: 0,
          }}
        >
          <HarvardLogo />
          <CourseraLogo />
        </div>

        {/* RIGHT PANEL — white */}
        <div
          style={{
            backgroundColor: "#ffffff",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "28px 32px",
            flex: 1,
          }}
        >
          {/* Row 1: TEDx | ACCA | IQA */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-around",
              gap: 16,
              padding: "18px 0",
            }}
          >
            <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
              <TEDxLogo />
            </div>
            <VDivider color="#c8c8c8" />
            <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
              <ACCALogo />
            </div>
            <VDivider color="#c8c8c8" />
            <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
              <IQALogo />
            </div>
          </div>

          <HDivider />

          {/* Row 2: ISDC | Toastmasters | CMA | DMI */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-around",
              gap: 16,
              padding: "18px 0",
            }}
          >
            <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
              <ISDCLogo />
            </div>
            <VDivider color="#c8a000" />
            <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
              <ToastmastersLogo />
            </div>
            <VDivider color="#c8a000" />
            <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
              <CMALogo />
            </div>
            <VDivider color="#c8a000" />
            <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
              <DMILogo />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}