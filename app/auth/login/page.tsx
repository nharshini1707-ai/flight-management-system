"use client";

import { useState } from "react";

import { supabase } from "@/src/lib/supabase-client";

import { useUserStore } from "@/src/store/useUserStore";

export default function LoginPage() {

  const [email, setEmail] =
    useState("");

  const {
    setSessionToken,
    setUserEmail,
  } = useUserStore();

  async function login() {

    if (!email) {

      alert(
        "Enter email"
      );

      return;
    }

    const { error } =
      await supabase.auth
        .signInWithOtp({
          email,
        });

    if (error) {

      alert(
        "Login failed"
      );

      return;
    }

    setSessionToken(
      "logged-in"
    );

    setUserEmail(email);

    alert(
      "Login successful"
    );

    window.location.href =
      "/dashboard";
  }

  return (

    <main
      style={{
        minHeight: "100vh",

        background:
          "linear-gradient(135deg,#020617,#111827)",

        color: "white",

        display: "flex",

        justifyContent:
          "center",

        alignItems:
          "center",

        padding: "30px",
      }}
    >

      <div
        style={{
          width: "100%",

          maxWidth: "450px",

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
          Login
        </h1>

        <input
          type="email"

          placeholder=
            "Enter email"

          onChange={(e) =>
            setEmail(
              e.target.value
            )
          }

          style={{
            width: "100%",

            padding: "14px",

            borderRadius:
              "10px",

            border: "none",

            marginBottom:
              "15px",
          }}
        />

        <button
          onClick={login}

          style={{
            width: "100%",

            padding: "14px",

            border: "none",

            borderRadius:
              "12px",

            background:
              "#38bdf8",

            color:
              "#020617",

            fontWeight:
              "bold",
          }}
        >
          Login
        </button>

      </div>

    </main>
  );
}