"use client";

export default function Navbar() {
  return (
    <nav
      style={{
        width: "100%",
        padding: "18px 30px",
        background: "rgba(2,6,23,0.95)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        borderBottom: "1px solid rgba(255,255,255,0.1)",
        flexWrap: "wrap",
        gap: "15px",
        position: "sticky",
        top: 0,
        zIndex: 10,
      }}
    >
      <a
        href="/"
        style={{
          color: "white",
          textDecoration: "none",
          fontWeight: "bold",
          fontSize: "22px",
        }}
      >
        ✈️ Flight System
      </a>

      <div
        style={{
          display: "flex",
          gap: "15px",
          flexWrap: "wrap",
        }}
      >
        <a href="/dashboard" style={linkStyle}>Dashboard</a>
        <a href="/search" style={linkStyle}>Search</a>
        <a href="/mybookings" style={linkStyle}>Bookings</a>
        <a href="/profile" style={linkStyle}>Profile</a>
      </div>
    </nav>
  );
}

const linkStyle = {
  color: "#e5e7eb",
  textDecoration: "none",
  fontWeight: "bold",
  padding: "8px 12px",
  borderRadius: "10px",
};