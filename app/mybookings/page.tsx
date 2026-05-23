"use client";

import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import { useUserStore } from "@/src/store/useUserStore";
import { useBookingStore } from "@/src/store/useBookingStore";

export default function MyBookingsPage() {
  const [bookings, setBookings] = useState<any[]>([]);

  const { cachedBookings, setCachedBookings } = useUserStore();
  const { resetBookingStore } = useBookingStore();

  async function getBookings() {
    const res = await fetch("/api/bookings");
    const data = await res.json();

    setBookings(data);
    setCachedBookings(data);
  }

  async function cancelBooking(id: number) {
    const confirmCancel = confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmCancel) return;

    await fetch("/api/bookings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });

    resetBookingStore();
    alert("Booking cancelled");
    getBookings();
  }

  function rescheduleBooking(id: number) {
    window.location.href = `/reschedule/${id}`;
  }

  useEffect(() => {
    if (cachedBookings.length > 0) {
      setBookings(cachedBookings);
    } else {
      getBookings();
    }
  }, []);

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg,#020617,#111827)",
        color: "white",
      }}
    >
      <Navbar />

      <div style={{ padding: "30px", maxWidth: "1000px", margin: "auto" }}>
        <h1 style={{ fontSize: "42px", marginBottom: "10px" }}>
          My Bookings
        </h1>

        <p style={{ color: "#cbd5e1", marginBottom: "30px" }}>
          Manage your confirmed, rescheduled and cancelled flights.
        </p>

        {bookings.length === 0 ? (
          <div style={emptyStyle}>
            <h2>No bookings yet</h2>
            <p style={{ color: "#cbd5e1" }}>
              Search flights and create your first booking.
            </p>

            <a href="/search">
              <button style={primaryButton}>
                Search Flights
              </button>
            </a>
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
              gap: "20px",
            }}
          >
            {bookings.map((booking) => (
              <div key={booking.id} style={cardStyle}>
                <h2>{booking.pnr_code}</h2>

                <p
                  style={{
                    color:
                      booking.status === "cancelled" ? "#f87171" : "#4ade80",
                    fontWeight: "bold",
                  }}
                >
                  Status: {booking.status}
                </p>

                <p>Flight ID: {booking.flight_id}</p>
                <p>Seat ID: {booking.seat_id}</p>

                <div style={{ display: "flex", gap: "10px", marginTop: "18px" }}>
                  <button
                    onClick={() => rescheduleBooking(booking.id)}
                    style={primaryButton}
                  >
                    Reschedule
                  </button>

                  <button
                    onClick={() => cancelBooking(booking.id)}
                    style={dangerButton}
                  >
                    Cancel
                  </button>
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
  padding: "24px",
  borderRadius: "20px",
  border: "1px solid rgba(255,255,255,0.1)",
  boxShadow: "0 15px 35px rgba(0,0,0,0.25)",
};

const emptyStyle = {
  background: "rgba(255,255,255,0.08)",
  padding: "35px",
  borderRadius: "22px",
  border: "1px solid rgba(255,255,255,0.1)",
  textAlign: "center" as const,
};

const primaryButton = {
  flex: 1,
  padding: "12px",
  border: "none",
  borderRadius: "12px",
  background: "#38bdf8",
  color: "#020617",
  fontWeight: "bold",
  cursor: "pointer",
};

const dangerButton = {
  flex: 1,
  padding: "12px",
  border: "none",
  borderRadius: "12px",
  background: "#ef4444",
  color: "white",
  fontWeight: "bold",
  cursor: "pointer",
};