"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Star, Users } from "lucide-react";
import { hotelRooms } from "@/lib/hotel-data";

function RoomsContent() {
  const searchParams = useSearchParams();
  const checkIn = searchParams.get("checkIn") || "";
  const checkOut = searchParams.get("checkOut") || "";
  const guests = searchParams.get("guests") || "";
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [priceRange, setPriceRange] = useState([0, 10000]);
  const [availableIds, setAvailableIds] = useState<string[] | null>(null);
  const [availabilityNote, setAvailabilityNote] = useState("");

  useEffect(() => {
    if (!checkIn || !checkOut || !guests) {
      return;
    }

    const params = new URLSearchParams({ checkIn, checkOut, guests });
    fetch(`/api/availability?${params.toString()}`)
      .then((response) => response.json())
      .then((data) => {
        setAvailableIds(
          (data.available || []).map((room: { id: string; slug?: string }) => room.slug || room.id),
        );
        setAvailabilityNote(
          `${data.totalOptions || 0} available for ${data.nights || 1} night${data.nights === 1 ? "" : "s"}${data.mode === "mock" ? " (mock mode)" : ""}`,
        );
        fetch("/api/track", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ event: "availability_search", properties: { checkIn, checkOut, guests } }),
        });
      })
      .catch(() => setAvailabilityNote("Availability check failed. Showing matching rooms."));
  }, [checkIn, checkOut, guests]);

  const hasDateSearch = Boolean(checkIn && checkOut && guests);
  const effectiveAvailableIds = hasDateSearch ? availableIds : null;
  const filteredRooms = hotelRooms.filter((room) => {
    const matchesType = !selectedType || room.label === selectedType;
    const matchesPrice = room.pricePerNight >= priceRange[0] && room.pricePerNight <= priceRange[1];
    const matchesGuests = !guests || room.capacity >= Number(guests);
    const matchesAvailability = !effectiveAvailableIds || effectiveAvailableIds.includes(room.id) || effectiveAvailableIds.includes(room.slug);
    return matchesType && matchesPrice && matchesGuests && matchesAvailability;
  });

  const roomTypes = ["Deluxe", "Garden View", "Forest View", "Suite", "Dormitory"];
  const bookingParams = new URLSearchParams({ checkIn, checkOut, guests });

  return (
    <div className="min-h-screen bg-[#f5ede3]">
      <div className="bg-gradient-to-r from-[#1a3c2a] to-[#3a7d44] py-12 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="mb-3 text-4xl font-bold md:text-5xl">Rooms & Availability</h1>
          <p className="text-lg text-[#d4a545]">
            Search real dates, compare room types, and create a booking hold.
          </p>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 lg:grid-cols-4 lg:px-8">
        <aside className="lg:col-span-1">
          <div className="sticky top-24 rounded-xl bg-white p-6 shadow-lg">
            <h3 className="mb-6 text-lg font-bold text-[#1a3c2a]">Filters</h3>
            <div className="mb-8">
              <h4 className="mb-4 font-semibold text-[#1a3c2a]">Room Type</h4>
              <div className="space-y-3">
                {roomTypes.map((type) => (
                  <label key={type} className="flex cursor-pointer items-center">
                    <input
                      type="checkbox"
                      checked={selectedType === type}
                      onChange={() => setSelectedType(selectedType === type ? null : type)}
                      className="h-4 w-4 accent-[#3a7d44]"
                    />
                    <span className="ml-3 text-[#2b1d14]">{type}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="mb-8">
              <h4 className="mb-4 font-semibold text-[#1a3c2a]">Price Range</h4>
              <div className="space-y-3">
                {[
                  ["All Prices", [0, 10000]],
                  ["Below ₹3,000", [0, 3000]],
                  ["₹3,000 - ₹6,000", [3000, 6000]],
                  ["₹6,000+", [6000, 10000]],
                ].map(([label, range]) => (
                  <label key={label as string} className="flex cursor-pointer items-center">
                    <input
                      type="radio"
                      name="price"
                      onChange={() => setPriceRange(range as number[])}
                      className="h-4 w-4 accent-[#3a7d44]"
                    />
                    <span className="ml-3 text-[#2b1d14]">{label as string}</span>
                  </label>
                ))}
              </div>
            </div>

            <button
              onClick={() => {
                setSelectedType(null);
                setPriceRange([0, 10000]);
              }}
              className="btn-outline w-full text-sm"
            >
              Reset Filters
            </button>
          </div>
        </aside>

        <main className="lg:col-span-3">
          <div className="mb-6 flex items-center justify-between gap-4">
            <div>
              <p className="font-semibold text-[#5c3d2e]">
                {filteredRooms.length} room{filteredRooms.length === 1 ? "" : "s"} found
              </p>
              {hasDateSearch && availabilityNote && <p className="mt-1 text-sm text-[#3a7d44]">{availabilityNote}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {filteredRooms.map((room) => (
              <div key={room.id} className="room-card overflow-hidden">
                <Link href={`/rooms/${room.slug}?${bookingParams.toString()}`} className="block">
                  <div className="relative flex h-64 items-center justify-center overflow-hidden bg-gradient-to-br from-[#d4a545] to-[#1a3c2a]">
                    <div className="text-8xl transition-transform duration-300 hover:scale-110">{room.image}</div>
                    <div className="absolute right-4 top-4 rounded-full bg-[#d4a545] px-3 py-1 text-sm font-semibold text-[#1a3c2a]">
                      {room.label}
                    </div>
                  </div>
                </Link>

                <div className="p-6">
                  <h3 className="mb-2 text-xl font-bold text-[#1a3c2a]">{room.name}</h3>
                  <p className="mb-3 text-sm text-[#5c3d2e]">{room.description}</p>
                  <div className="mb-4 flex items-center gap-2">
                    <Star className="h-4 w-4 fill-[#d4a545] text-[#d4a545]" />
                    <span className="text-sm font-semibold text-[#1a3c2a]">{room.rating}</span>
                    <span className="text-xs text-[#5c3d2e]">({room.reviews} reviews)</span>
                  </div>
                  <div className="mb-4 flex flex-wrap gap-2">
                    {room.amenities.slice(0, 3).map((amenity) => (
                      <span key={amenity} className="rounded bg-[#f5ede3] px-2 py-1 text-xs text-[#1a3c2a]">
                        {amenity}
                      </span>
                    ))}
                  </div>
                  <div className="mb-6 flex items-center justify-between">
                    <div className="flex items-center gap-1 text-[#5c3d2e]">
                      <Users className="h-4 w-4" />
                      <span className="text-sm">Up to {room.capacity} guests</span>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-[#5c3d2e]">From</p>
                      <p className="text-2xl font-bold text-[#1a3c2a]">
                        ₹{room.pricePerNight.toLocaleString("en-IN")}
                      </p>
                    </div>
                  </div>
                  {checkIn && checkOut ? (
                    <Link href={`/booking?roomId=${room.id}&${bookingParams.toString()}`} className="btn-primary block text-center">
                      Book This Room
                    </Link>
                  ) : (
                    <Link href={`/rooms/${room.slug}`} className="btn-outline block text-center">
                      View Details
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}

export default function RoomsPage() {
  return (
    <Suspense fallback={<div>Loading rooms...</div>}>
      <RoomsContent />
    </Suspense>
  );
}
