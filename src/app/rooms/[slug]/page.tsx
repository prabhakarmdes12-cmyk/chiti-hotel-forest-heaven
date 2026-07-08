"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import { Check, Phone, Star, Users, Wifi } from "lucide-react";
import { getHotelRoom } from "@/lib/hotel-data";

export default function RoomDetailPage() {
  const params = useParams<{ slug: string }>();
  const searchParams = useSearchParams();
  const room = getHotelRoom(params.slug);
  const [checkIn, setCheckIn] = useState(searchParams.get("checkIn") || "");
  const [checkOut, setCheckOut] = useState(searchParams.get("checkOut") || "");
  const [guests, setGuests] = useState(searchParams.get("guests") || String(room?.capacity || 2));
  const [availability, setAvailability] = useState("");
  const [checking, setChecking] = useState(false);

  if (!room) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f5ede3]">
        <div className="text-center">
          <h1 className="mb-4 text-3xl font-bold text-[#1a3c2a]">Room not found</h1>
          <Link href="/rooms" className="btn-primary">Back to Rooms</Link>
        </div>
      </div>
    );
  }

  const selectedRoom = room;
  const bookingParams = new URLSearchParams({
    roomId: selectedRoom.id,
    checkIn,
    checkOut,
    guests,
  });

  async function checkAvailability() {
    if (!checkIn || !checkOut) return;
    setChecking(true);
    const params = new URLSearchParams({ checkIn, checkOut, guests });
    try {
      const response = await fetch(`/api/availability?${params.toString()}`);
      const data = await response.json();
      const available = (data.available || []).some(
        (item: { id: string; slug?: string }) => item.id === selectedRoom.id || item.slug === selectedRoom.slug,
      );
      setAvailability(
        available
          ? `${selectedRoom.name} is available${data.mode === "mock" ? " (mock mode)" : ""}.`
          : "This room is not available for those dates.",
      );
    } finally {
      setChecking(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#f5ede3]">
      <div className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-sm">
            <Link href="/" className="text-[#3a7d44] hover:underline">Home</Link>
            <span className="text-[#5c3d2e]">/</span>
            <Link href="/rooms" className="text-[#3a7d44] hover:underline">Rooms</Link>
            <span className="text-[#5c3d2e]">/</span>
            <span className="font-semibold text-[#1a3c2a]">{room.name}</span>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 lg:grid-cols-3 lg:px-8">
        <div className="lg:col-span-2">
          <span className="mb-6 inline-block rounded-full bg-[#d4a545] px-4 py-2 font-semibold text-[#1a3c2a]">
            {room.label}
          </span>
          <h1 className="mb-4 text-4xl font-bold text-[#1a3c2a] md:text-5xl">{room.name}</h1>
          <div className="mb-6 flex items-center gap-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className={`h-5 w-5 ${i < Math.floor(room.rating) ? "fill-[#d4a545] text-[#d4a545]" : "text-gray-300"}`} />
            ))}
            <span className="font-semibold text-[#1a3c2a]">{room.rating}</span>
            <span className="text-[#5c3d2e]">({room.reviews} reviews)</span>
          </div>

          <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4">
            {[room.image, "🛏️", "☕", "🌿"].map((image, index) => (
              <div key={index} className="flex h-32 items-center justify-center rounded-lg bg-gradient-to-br from-[#d4a545] to-[#1a3c2a] text-6xl md:h-40">
                {image}
              </div>
            ))}
          </div>

          <section className="mb-8">
            <h2 className="mb-4 text-2xl font-bold text-[#1a3c2a]">About This Room</h2>
            <p className="leading-relaxed text-[#2b1d14]">{room.fullDescription}</p>
          </section>

          <section className="mb-8">
            <h2 className="mb-6 text-2xl font-bold text-[#1a3c2a]">Amenities</h2>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
              {room.amenities.map((amenity) => (
                <div key={amenity} className="flex items-center gap-3">
                  <Check className="h-5 w-5 flex-shrink-0 text-[#3a7d44]" />
                  <span className="text-[#2b1d14]">{amenity}</span>
                </div>
              ))}
            </div>
          </section>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-lg bg-white p-6">
              <Users className="mb-3 h-8 w-8 text-[#3a7d44]" />
              <h3 className="mb-2 font-semibold text-[#1a3c2a]">Capacity</h3>
              <p className="text-[#5c3d2e]">Up to {room.capacity} guests</p>
            </div>
            <div className="rounded-lg bg-white p-6">
              <Wifi className="mb-3 h-8 w-8 text-[#3a7d44]" />
              <h3 className="mb-2 font-semibold text-[#1a3c2a]">Connectivity</h3>
              <p className="text-[#5c3d2e]">High-speed WiFi included</p>
            </div>
          </div>
        </div>

        <aside>
          <div className="sticky top-24 rounded-xl bg-white p-8 shadow-lg">
            <div className="mb-6 border-b border-gray-200 pb-6">
              <p className="mb-2 text-sm text-[#5c3d2e]">Price per night</p>
              <p className="text-4xl font-bold text-[#1a3c2a]">₹{room.pricePerNight.toLocaleString("en-IN")}</p>
            </div>

            <div className="mb-6 space-y-4">
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-[#1a3c2a]">Check-in</span>
                <input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} className="w-full rounded-lg border-2 border-[#d4a545] px-4 py-2" />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-[#1a3c2a]">Check-out</span>
                <input type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} className="w-full rounded-lg border-2 border-[#d4a545] px-4 py-2" />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-[#1a3c2a]">Guests</span>
                <select value={guests} onChange={(e) => setGuests(e.target.value)} className="w-full rounded-lg border-2 border-[#d4a545] px-4 py-2">
                  {[...Array(room.capacity)].map((_, i) => (
                    <option key={i + 1} value={i + 1}>{i + 1} {i === 0 ? "Guest" : "Guests"}</option>
                  ))}
                </select>
              </label>
            </div>

            {availability && <p className="mb-4 rounded-lg bg-[#f5ede3] p-3 text-sm text-[#1a3c2a]">{availability}</p>}
            <button disabled={!checkIn || !checkOut || checking} onClick={checkAvailability} className="btn-outline mb-3 w-full disabled:opacity-60">
              {checking ? "Checking..." : "Check Availability"}
            </button>
            <Link
              href={`/booking?${bookingParams.toString()}`}
              className={`mb-6 block w-full text-center ${checkIn && checkOut ? "btn-primary" : "pointer-events-none rounded-lg bg-gray-300 px-6 py-3 font-semibold text-gray-500"}`}
            >
              Book Now
            </Link>

            <div className="border-t border-gray-200 pt-6">
              <p className="mb-4 text-sm text-[#5c3d2e]">Need help? Contact our team</p>
              <div className="mb-3 flex items-center gap-3">
                <Phone className="h-5 w-5 text-[#3a7d44]" />
                <a href="tel:+918888888888" className="font-semibold text-[#1a3c2a] hover:text-[#3a7d44]">
                  +91 8888 888 888
                </a>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
