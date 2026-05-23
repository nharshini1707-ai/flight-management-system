"use client";

import Navbar from "../../components/Navbar";

import { useState } from "react";

export default function SearchPage() {

  const [origin, setOrigin] =
    useState("");

  const [destination,
    setDestination] =
    useState("");

  const [date, setDate] =
    useState("");

  const [passengers,
    setPassengers] =
    useState("");

  function handleSearch() {

    if (
      !origin ||
      !destination ||
      !date ||
      !passengers
    ) {

      alert(
        "Please fill all fields"
      );

      return;
    }

    window.location.href =
      `/results?origin=${origin}&destination=${destination}&date=${date}&passengers=${passengers}`;
  }

  return (

    <main
      style={{
        minHeight: "100vh",

        background:
          "linear-gradient(135deg,#020617,#111827)",

        color: "white",
      }}
    >

      <Navbar />

      <div
        style={{
          display: "flex",

          justifyContent:
            "center",

          alignItems:
            "center",

          padding: "40px",
        }}
      >

        <section
          style={{
            width: "100%",

            maxWidth: "520px",

            background:
              "rgba(255,255,255,0.08)",

            padding: "32px",

            borderRadius:
              "22px",
          }}
        >

          <h1
            style={{
              fontSize: "38px",

              marginBottom:
                "10px",
            }}
          >
            Flight Search
          </h1>

          <p
            style={{
              marginBottom:
                "28px",

              color:
                "#cbd5e1",
            }}
          >
            Search and book
            your next flight
          </p>

          <input
            placeholder="Origin"

            value={origin}

            onChange={(e) =>
              setOrigin(
                e.target.value
              )
            }

            style={inputStyle}
          />

          <input
            placeholder=
              "Destination"

            value={destination}

            onChange={(e) =>
              setDestination(
                e.target.value
              )
            }

            style={inputStyle}
          />

          <input
            type="date"

            value={date}

            onChange={(e) =>
              setDate(
                e.target.value
              )
            }

            style={inputStyle}
          />

          <input
            type="number"

            placeholder=
              "Passengers"

            value={passengers}

            onChange={(e) =>
              setPassengers(
                e.target.value
              )
            }

            style={inputStyle}
          />

          <button
            onClick={
              handleSearch
            }

            style={{
              width: "100%",

              padding: "14px",

              borderRadius:
                "14px",

              border: "none",

              background:
                "#38bdf8",

              color:
                "#020617",

              fontWeight:
                "bold",

              fontSize: "16px",
            }}
          >
            Search Flights
          </button>

        </section>

      </div>

    </main>
  );
}

const inputStyle = {

  width: "100%",

  padding: "14px",

  marginBottom: "14px",

  borderRadius:
    "14px",

  border:
    "1px solid rgba(255,255,255,0.2)",

  background:
    "rgba(255,255,255,0.95)",

  color:
    "#020617",

  fontSize:
    "15px",
};