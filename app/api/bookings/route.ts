import { NextResponse } from "next/server";

import { supabase } from "@/src/lib/supabase";

export async function GET() {

  const { data, error } =
    await supabase
      .from("bookings")
      .select("*");

  return NextResponse.json(data);
}

export async function PATCH(
  request: Request
) {
  
  const body =
    await request.json();

  const { id, status } =
    body;

  const { data, error } =
    await supabase
      .from("bookings")
      .update({
        status:
          status || "cancelled",
      })
      .eq("id", id)
      .select();

  return NextResponse.json(data);
}