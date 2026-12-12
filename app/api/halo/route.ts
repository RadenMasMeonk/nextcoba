import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    pesan: "Halo dari Backend Next.js!",
    waktu: new Date().toLocaleTimeString("id-ID"),
  });
}

export async function POST(request: Request) {
  const body = await request.json();
  const nama = body.nama || "Teman";

  return NextResponse.json({
    balasan: `Halo ${nama}, data kamu sudah diterima oleh backend!`,
  });
}
