import Navbar from "../../components/Navbar";
import { supabase } from "@/src/lib/supabase-client";

async function getFlights() {
  const { data } = await supabase
    .from("flights")
    .select("*");

  return data || [];
}

export default async function ResultsPage({
  searchParams,
}: {
  searchParams: Promise<{
    origin?: string;
    destination?: string;
    date?: string;
    passengers?: string;
  }>;
}) {
  const params = await searchParams;
  const flights = await getFlights();

  const filteredFlights = flights.filter((flight: any) => {
    return (
      flight.origin
        .toLowerCase()
        .includes((params.origin || "").toLowerCase()) &&
      flight.destination
        .toLowerCase()
        .includes((params.destination || "").toLowerCase())
    );
  });

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg,#020617,#111827)",
        color: "white",
      }}
    >
      <Navbar />

      <div style={{ maxWidth: "1000px", margin: "auto", padding: "30px" }}>
        <h1 style={{ fontSize: "42px", marginBottom: "10px" }}>
          Available Flights
        </h1>

        <p style={{ marginBottom: "30px", color: "#cbd5e1" }}>
          {params.origin} → {params.destination} | {params.passengers} Passenger(s)
        </p>

        {filteredFlights.length === 0 ? (
          <div style={emptyStyle}>
            <h2>No flights found</h2>
            <p style={{ color: "#cbd5e1" }}>
              Try another origin or destination.
            </p>
            <a href="/search">
              <button style={primaryButton}>Back to Search</button>
            </a>
          </div>
        ) : (
          <div style={{ display: "grid", gap: "20px" }}>
            {filteredFlights.map((flight: any) => (
              <div key={flight.id} style={cardStyle}>
                <div>
                  <h2>{flight.flight_no}</h2>

                  <p style={{ color: "#cbd5e1" }}>
                    {flight.origin} → {flight.destination}
                  </p>

                  <p>Aircraft: {flight.aircraft_type}</p>
                  <p>Status: {flight.status}</p>
                  <p>Departure: {flight.departs_at}</p>
                  <p>Arrival: {flight.arrives_at}</p>
                </div>

                <div>
                  <h2>₹{flight.base_price}</h2>

                  <select style={selectStyle}>
                    <option>Economy</option>
                    <option>Business</option>
                    <option>First Class</option>
                  </select>

                  <br />
                  <br />

                  <a href={`/booking/${flight.id}`}>
                    <button style={primaryButton}>
                      Select Flight
                    </button>
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

const cardStyle = {
  background: "rgba(255,255,255,0.08)",
  border: "1px solid rgba(255,255,255,0.1)",
  padding: "24px",
  borderRadius: "22px",
  display: "flex",
  justifyContent: "space-between",
  gap: "20px",
  flexWrap: "wrap" as const,
  boxShadow: "0 15px 35px rgba(0,0,0,0.25)",
};

const emptyStyle = {
  background: "rgba(255,255,255,0.08)",
  padding: "35px",
  borderRadius: "22px",
  textAlign: "center" as const,
};

const selectStyle = {
  padding: "12px",
  borderRadius: "12px",
  border: "none",
  width: "160px",
};

const primaryButton = {
  padding: "12px 18px",
  border: "none",
  borderRadius: "12px",
  background: "#38bdf8",
  color: "#020617",
  fontWeight: "bold",
  cursor: "pointer",
};