"use client";

import Navbar from "../../components/Navbar";

import { useUserStore } from "@/src/store/useUserStore";

export default function ProfilePage() {

  const {
    userEmail,
    sessionToken,
    resetUserStore,
  } = useUserStore();

  function logout() {

    resetUserStore();

    alert(
      "Logged out"
    );

    window.location.href =
      "/auth/login";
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
          padding: "30px",

          maxWidth: "500px",

          margin: "auto",
        }}
      >

        <div
          style={{
            background:
              "rgba(255,255,255,0.08)",

            padding: "35px",

            borderRadius:
              "24px",
          }}
        >

          <h1
            style={{
              fontSize: "36px",

              marginBottom:
                "20px",
            }}
          >
            Profile
          </h1>

          <p>
            Email:
            {" "}
            {userEmail || "Guest"}
          </p>

          <p>
            Session:
            {" "}
            {sessionToken
              ? "Active"
              : "Inactive"}
          </p>

          <button
            onClick={logout}

            style={{
              width: "100%",

              marginTop: "20px",

              padding: "14px",

              border: "none",

              borderRadius:
                "12px",

              background:
                "#ef4444",

              color: "white",

              fontWeight:
                "bold",
            }}
          >
            Logout
          </button>

        </div>

      </div>

    </main>
  );
}