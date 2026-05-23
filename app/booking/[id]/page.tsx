"use client";

import { useEffect, useState, use } from "react";
import { supabase } from "@/src/lib/supabase-client";
import { useBookingStore } from "@/src/store/useBookingStore";
import Navbar from "../../../components/Navbar";

export default function BookingPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  const {
    setSelectedFlightId,
    setSelectedSeat: saveSeat,
    resetBookingStore,
  } = useBookingStore();

  const [selectedSeat, setSelectedSeat] = useState("");
  const [selectedSeatId, setSelectedSeatId] = useState<number | null>(null);
  const [seats, setSeats] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [passport, setPassport] = useState("");
  const [nationality, setNationality] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setSelectedFlightId(Number(id));
  }, [id, setSelectedFlightId]);

  useEffect(() => {
    async function getSeats() {
      const res = await fetch(`/api/seats?flightId=${id}`);
      const data = await res.json();

      const bookingRes = await fetch("/api/bookings");
      const bookings = await bookingRes.json();

      const bookedSeatIds = bookings.map((booking: any) => booking.seat_id);

      const updatedSeats = data.map((seat: any) => ({
        ...seat,
        is_available: !bookedSeatIds.includes(seat.id),
      }));

      setSeats(updatedSeats);
    }

    getSeats();
  }, [id]);

  async function handleBooking() {
    if (!selectedSeat || !name || !passport || !nationality) {
      alert("Please fill all details");
      return;
    }

    setLoading(true);

    const { data, error } = await supabase
      .from("bookings")
      .insert([
        {
          user_id: null,
          flight_id: Number(id),
          seat_id: selectedSeatId,
          status: "confirmed",
          pnr_code: "PNR" + Math.floor(Math.random() * 100000),
          total_price: 5000,
        },
      ])
      .select();

    if (error) {
      alert("Booking failed");
      setLoading(false);
      return;
    }

    if (data) {
      await supabase.from("passengers").insert([
        {
          booking_id: data[0].id,
          full_name: name,
          passport_no: passport,
          nationality,
        },
      ]);
    }

    resetBookingStore();
    window.location.href = "/confirmation";
  }

  return (
    <main style={pageStyle}>
      <Navbar />

      <div style={{ padding: "30px" }}>
        <div style={cardStyle}>
          <h1 style={{ fontSize: "38px", marginBottom: "10px" }}>
            Complete Booking
          </h1>

          <p style={{ color: "#cbd5e1", marginBottom: "25px" }}>
            Choose your seat and enter passenger details.
          </p>

          <h3>Select Seat</h3>

          <div style={legendStyle}>
            <span>🟩 Selected</span>
            <span>⬜ Available</span>
            <span>⬛ Occupied</span>
          </div>

          {seats.length === 0 ? (
            <p style={{ color: "#cbd5e1" }}>Loading seats...</p>
          ) : (
            <div style={seatGridStyle}>
              {seats.map((seat) => (
                <button
                  key={seat.id}
                  disabled={!seat.is_available}
                  onClick={() => {
                    setSelectedSeat(seat.seat_number);
                    saveSeat(seat.seat_number);
                    setSelectedSeatId(seat.id);
                  }}
                  style={{
                    ...seatButtonStyle,
                    color: !seat.is_available ? "white" : "black",
                    backgroundColor: !seat.is_available
                      ? "#475569"
                      : selectedSeat === seat.seat_number
                      ? "#22c55e"
                      : "white",
                  }}
                >
                  {seat.seat_number}
                </button>
              ))}
            </div>
          )}

          <h2 style={{ marginBottom: "20px" }}>
            Selected Seat: {selectedSeat || "None"}
          </h2>

          <h3>Passenger Details</h3>

          <input
            placeholder="Full Name"
            onChange={(e) => setName(e.target.value)}
            style={inputStyle}
          />

          <input
            placeholder="Passport Number"
            onChange={(e) => setPassport(e.target.value)}
            style={inputStyle}
          />

          <input
            placeholder="Nationality"
            onChange={(e) => setNationality(e.target.value)}
            style={inputStyle}
          />

          <button onClick={handleBooking} disabled={loading} style={primaryButton}>
            {loading ? "Booking..." : "Confirm Booking"}
          </button>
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

const cardStyle = {
  maxWidth: "560px",
  margin: "auto",
  background: "rgba(255,255,255,0.08)",
  padding: "32px",
  borderRadius: "24px",
  border: "1px solid rgba(255,255,255,0.1)",
  boxShadow: "0 20px 60px rgba(0,0,0,0.35)",
};

const legendStyle = {
  display: "flex",
  gap: "14px",
  flexWrap: "wrap" as const,
  marginBottom: "20px",
  color: "#cbd5e1",
};

const seatGridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(3, 72px)",
  gap: "12px",
  marginBottom: "30px",
};

const seatButtonStyle = {
  height: "56px",
  borderRadius: "12px",
  border: "none",
  cursor: "pointer",
  fontWeight: "bold",
};

const inputStyle = {
  width: "100%",
  padding: "14px",
  marginBottom: "12px",
  borderRadius: "12px",
  border: "none",
};

const primaryButton = {
  width: "100%",
  padding: "14px",
  borderRadius: "12px",
  border: "none",
  background: "#38bdf8",
  color: "#020617",
  fontWeight: "bold",
  cursor: "pointer",
};