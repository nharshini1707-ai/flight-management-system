import { supabase } from "@/src/lib/supabase-client";

async function getCounts() {

  const { data: flights } =
    await supabase
      .from("flights")
      .select("*");

  const { data: bookings } =
    await supabase
      .from("bookings")
      .select("*");

  const { data: passengers } =
    await supabase
      .from("passengers")
      .select("*");

  return {
    flights:
      flights?.length || 0,

    bookings:
      bookings?.length || 0,

    passengers:
      passengers?.length || 0,
  };
}

export default async function AdminPage() {

  const counts =
    await getCounts();

  return (

    <main
      style={{
        minHeight: "100vh",

        background:
          "linear-gradient(135deg,#020617,#111827)",

        color: "white",

        padding: "30px",
      }}
    >

      <h1
        style={{
          fontSize: "40px",

          marginBottom: "30px",
        }}
      >
        Admin Dashboard
      </h1>

      <div
        style={{
          display: "grid",

          gridTemplateColumns:
            "repeat(auto-fit,minmax(250px,1fr))",

          gap: "20px",
        }}
      >

        <div
          style={cardStyle}
        >
          <h2>
            Total Flights
          </h2>

          <p
            style={numberStyle}
          >
            {counts.flights}
          </p>
        </div>

        <div
          style={cardStyle}
        >
          <h2>
            Total Bookings
          </h2>

          <p
            style={numberStyle}
          >
            {counts.bookings}
          </p>
        </div>

        <div
          style={cardStyle}
        >
          <h2>
            Active Passengers
          </h2>

          <p
            style={numberStyle}
          >
            {counts.passengers}
          </p>
        </div>

      </div>

    </main>
  );
}

const cardStyle = {

  background:
    "rgba(255,255,255,0.08)",

  padding: "25px",

  borderRadius: "20px",

  border:
    "1px solid rgba(255,255,255,0.1)",
};

const numberStyle = {

  fontSize: "40px",

  fontWeight: "bold",

  marginTop: "10px",
};