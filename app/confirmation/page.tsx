"use client";

import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import { supabase } from "@/src/lib/supabase-client";
import { useBookingStore } from "@/src/store/useBookingStore";

export default function ConfirmationPage() {
  const [booking, setBooking] = useState<any>(null);
  const [flight, setFlight] = useState<any>(null);
  const [seat, setSeat] = useState<any>(null);

  const { selectedFlightId, selectedSeat } = useBookingStore();

  useEffect(() => {
    async function loadData() {
      const { data: bookings } = await supabase
        .from("bookings")
        .select("*");

      const latestBooking = bookings?.[bookings.length - 1];

      setBooking(latestBooking);

      const { data: flights } = await supabase
        .from("flights")
        .select("*")
        .eq("id", selectedFlightId);

      setFlight(flights?.[0]);

      const { data: seats } = await supabase
        .from("seats")
        .select("*")
        .eq("seat_number", selectedSeat);

      setSeat(seats?.[0]);
    }

    loadData();
  }, [selectedFlightId, selectedSeat]);

  return (
    <main style={pageStyle}>
      <Navbar />

      <div style={centerStyle}>
        <div style={cardStyle}>
          <h1 style={{ fontSize: "40px", marginBottom: "20px" }}>
            Booking Confirmed ✅
          </h1>

          {!booking ? (
            <p>No recent booking found.</p>
          ) : (
            <>
              <p>PNR: {booking?.pnr_code}</p>
              <p>Flight: {flight?.flight_no || "Confirmed"}</p>
              <p>
                Route: {flight?.origin || "Selected"} →{" "}
                {flight?.destination || "Destination"}
              </p>
              <p>Seat: {seat?.seat_number || selectedSeat || booking?.seat_id}</p>
              <p>Status: {booking?.status}</p>
            </>
          )}

          <br />

          <a href="/mybookings">
            <button style={primaryButton}>
              View My Bookings
            </button>
          </a>
        </div>
      </div>
    </main>
  );
}

const pageStyle = {
  minHeight: "100vh",
  background: "linear-gradient(135deg,#020617,#111827)",
  color: "white",
};

const centerStyle = {
  minHeight: "calc(100vh - 80px)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  padding: "30px",
};

const cardStyle = {
  width: "100%",
  maxWidth: "520px",
  background: "rgba(255,255,255,0.08)",
  padding: "36px",
  borderRadius: "24px",
  textAlign: "center" as const,
  border: "1px solid rgba(255,255,255,0.1)",
  boxShadow: "0 20px 60px rgba(0,0,0,0.35)",
};

const primaryButton = {
  width: "100%",
  padding: "14px",
  border: "none",
  borderRadius: "12px",
  background: "#38bdf8",
  color: "#020617",
  fontWeight: "bold",
  cursor: "pointer",
};