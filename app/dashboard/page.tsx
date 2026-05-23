"use client";

import Navbar from "@/components/Navbar";
import { useUserStore } from "@/src/store/useUserStore";

export default function DashboardPage() {

  const {
    sessionToken,
    userEmail,
  } = useUserStore();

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
          padding: "30px",
        }}
      >

        <h1
          style={{
            fontSize: "40px",
          }}
        >
          Dashboard
        </h1>

        <p>
          User Email:
          {" "}
          {userEmail || "Guest"}
        </p>

        <p>
          Session:
          {" "}
          {sessionToken
            ? "Active"
            : "Not logged in"}
        </p>

        <a href="/search">

          <button
            style={{
              marginTop: "20px",

              padding: "12px",

              borderRadius:
                "10px",

              border: "none",

              background:
                "#38bdf8",

              color:
                "#020617",

              fontWeight:
                "bold",
            }}
          >
            Search Flights
          </button>

        </a>

      </div>

    </main>
  );
}