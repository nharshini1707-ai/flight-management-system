import Navbar from "../components/Navbar";

export default function HomePage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg,#020617,#111827)",
        color: "white",
      }}
    >
      <Navbar />

      <section
        style={{
          minHeight: "calc(100vh - 80px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "40px",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: "850px" }}>
          <h1
            style={{
              fontSize: "58px",
              marginBottom: "20px",
            }}
          >
            Flight Management Web App ✈️
          </h1>

          <p
            style={{
              fontSize: "20px",
              color: "#cbd5e1",
              marginBottom: "35px",
              lineHeight: "1.8",
            }}
          >
            A modern airline booking platform built using Next.js, Supabase and
            Zustand with flight search, seat booking, rescheduling, booking
            management and authentication.
          </p>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "18px",
              flexWrap: "wrap",
            }}
          >
            <a href="/search">
              <button style={primaryButton}>
                Start Booking
              </button>
            </a>

            <a href="/dashboard">
              <button style={secondaryButton}>
                Open Dashboard
              </button>
            </a>

            <a href="/mybookings">
              <button style={secondaryButton}>
                View Bookings
              </button>
            </a>
          </div>
        </div>
      </section>

      
    </main>
  );
}

const primaryButton = {
  padding: "16px 28px",
  border: "none",
  borderRadius: "14px",
  background: "#38bdf8",
  color: "#020617",
  fontWeight: "bold",
  fontSize: "16px",
  cursor: "pointer",
};

const secondaryButton = {
  padding: "16px 28px",
  border: "1px solid rgba(255,255,255,0.2)",
  borderRadius: "14px",
  background: "transparent",
  color: "white",
  fontWeight: "bold",
  fontSize: "16px",
  cursor: "pointer",
};