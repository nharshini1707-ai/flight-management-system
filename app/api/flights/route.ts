import { NextResponse } from "next/server";
import { supabase } from "@/src/lib/supabase-client";

export async function GET() {
  const { data, error } = await supabase
    .from("flights")
    .select("*");

  if (error) {
    return NextResponse.json([]);
  }

  return NextResponse.json(data);
}