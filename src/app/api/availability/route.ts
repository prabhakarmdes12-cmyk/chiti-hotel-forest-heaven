import { NextResponse } from "next/server";
import { chitiFetch, isConsoleConfigured } from "@/lib/chiti";
import { countNights, hotelRooms } from "@/lib/hotel-data";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const checkIn = url.searchParams.get("checkIn");
  const checkOut = url.searchParams.get("checkOut");
  const guests = Number(url.searchParams.get("guests") || "1");

  if (!checkIn || !checkOut) {
    return NextResponse.json({ error: "checkIn and checkOut are required" }, { status: 400 });
  }

  if (isConsoleConfigured()) {
    return chitiFetch(`/api/public/availability?${url.searchParams.toString()}`);
  }

  const nights = countNights(checkIn, checkOut);
  const available = hotelRooms
    .filter((room) => room.capacity >= guests)
    .map((room) => ({
      id: room.id,
      slug: room.slug,
      name: room.name,
      type: room.type,
      label: room.label,
      pricePerNight: room.pricePerNight,
      totalPrice: room.pricePerNight * nights,
      capacity: room.capacity,
      bedType: room.bedType,
      amenities: room.amenities,
      stock: room.stock,
    }));

  return NextResponse.json({
    mode: "mock",
    checkIn,
    checkOut,
    nights,
    guests,
    available,
    totalOptions: available.length,
  });
}
