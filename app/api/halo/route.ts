import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    pesan: "Halo dari Backend Next.js!",
    waktu: new Date().toLocaleTimeString("id-ID"),
  });
}
