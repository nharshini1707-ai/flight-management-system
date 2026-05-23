"use client";

import { use, useState } from "react";
import Navbar from "../../../components/Navbar";

export default function ReschedulePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  const [date, setDate] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleReschedule() {
    if (!date) {
      alert("Please select a date");
      return;
    }

    setLoading(true);

    await fetch("/api/bookings", {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id,
        status: "rescheduled",
      }),
    });

    setSuccess(true);

    setTimeout(() => {
      window.location.href = "/mybookings";
    }, 1500);
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg,#020617,#111827)",
        color: "white",
      }}
    >
      <Navbar />

      <div
        style={{
          minHeight: "calc(100vh - 80px)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "30px",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: "500px",
            background: "rgba(255,255,255,0.08)",
            padding: "35px",
            borderRadius: "24px",
          }}
        >
          <h1 style={{ fontSize: "36px", marginBottom: "20px" }}>
            Reschedule Booking
          </h1>

          <p style={{ marginBottom: "20px" }}>
            Booking ID: {id}
          </p>

          <input
            type="date"
            onChange={(e) => setDate(e.target.value)}
            style={{
              width: "100%",
              padding: "14px",
              borderRadius: "10px",
              border: "none",
              marginBottom: "16px",
            }}
          />

          <button
            onClick={handleReschedule}
            disabled={loading}
            style={{
              width: "100%",
              padding: "14px",
              border: "none",
              borderRadius: "12px",
              background: "#38bdf8",
              color: "#020617",
              fontWeight: "bold",
            }}
          >
            {loading ? "Rescheduling..." : "Confirm Reschedule"}
          </button>

          {success && (
            <p
              style={{
                color: "#4ade80",
                marginTop: "20px",
                textAlign: "center",
              }}
            >
              Booking Rescheduled Successfully ✅
            </p>
          )}
        </div>
      </div>
    </main>
  );
}