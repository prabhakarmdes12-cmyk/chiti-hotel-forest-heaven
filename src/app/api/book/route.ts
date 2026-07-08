import { NextResponse } from "next/server";
import { chitiFetch, isConsoleConfigured } from "@/lib/chiti";
import { countNights, getHotelRoom } from "@/lib/hotel-data";

export async function POST(request: Request) {
  const body = await request.json();

  if (isConsoleConfigured()) {
    return chitiFetch("/api/public/book", {
      method: "POST",
      body: JSON.stringify({ ...body, source: "website" }),
    });
  }

  const room = getHotelRoom(body.roomId);
  if (!room) {
    return NextResponse.json({ error: "Room not found" }, { status: 404 });
  }

  const nights = countNights(body.checkIn, body.checkOut);
  return NextResponse.json(
    {
      mode: "mock",
      booking: {
        id: `FH-${Date.now().toString().slice(-6)}`,
        room: room.name,
        checkIn: body.checkIn,
        checkOut: body.checkOut,
        nights,
        guests: Number(body.guests || 1),
        totalAmount: room.pricePerNight * nights,
        status: "PENDING",
        paymentStatus: "UNPAID",
        holdExpiresAt: new Date(Date.now() + 15 * 60 * 1000).toISOString(),
      },
      message: "Booking held for 15 minutes. Console fallback mode is active.",
    },
    { status: 201 },
  );
}
