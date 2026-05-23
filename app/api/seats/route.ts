import { supabase } from "@/src/lib/supabase-client";
import { NextResponse } from "next/server";

export async function GET(request: Request) {

  const { searchParams } = new URL(request.url);
  const flightId = searchParams.get("flightId"); 
  const seatId = searchParams.get("seatId");

  let query = supabase.from("seats").select("*");
  if (flightId) {
    query = query.eq("flight_id", flightId);
  }
  if (seatId) {
    query = query.eq("id", seatId);
  }
  const { data } = await query;
  return NextResponse.json(data);
}