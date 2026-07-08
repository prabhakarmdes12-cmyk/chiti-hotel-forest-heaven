"use client";

import { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Calendar, Check, Users } from "lucide-react";
import { countNights, getHotelRoom } from "@/lib/hotel-data";

type BookingResult = {
  booking: {
    id: string;
    room: string;
    checkIn: string;
    checkOut: string;
    nights: number;
    guests: number;
    totalAmount: number;
    status: string;
    holdExpiresAt?: string;
  };
  message: string;
  mode?: string;
};

function BookingContent() {
  const searchParams = useSearchParams();
  const roomId = searchParams.get("roomId") || "";
  const checkIn = searchParams.get("checkIn") || "";
  const checkOut = searchParams.get("checkOut") || "";
  const guests = searchParams.get("guests") || "2";
  const room = getHotelRoom(roomId);
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [specialRequests, setSpecialRequests] = useState("");
  const [result, setResult] = useState<BookingResult | null>(null);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const nights = useMemo(
    () => (checkIn && checkOut ? countNights(checkIn, checkOut) : 1),
    [checkIn, checkOut],
  );

  if (!room || !checkIn || !checkOut) {
    return (
      <div className="min-h-screen bg-[#f5ede3] px-4 py-20">
        <div className="mx-auto max-w-2xl rounded-xl bg-white p-8 text-center shadow-lg">
          <h1 className="text-3xl font-bold text-[#1a3c2a]">Choose a room first</h1>
          <p className="mt-3 text-[#5c3d2e]">
            Select dates and a room before completing a booking.
          </p>
          <Link href="/rooms" className="btn-primary mt-6 inline-block">
            Browse Rooms
          </Link>
        </div>
      </div>
    );
  }

  const selectedRoom = room;
  const total = selectedRoom.pricePerNight * nights;

  async function submitBooking(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/book", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          roomId: selectedRoom.id,
          checkIn,
          checkOut,
          guests: Number(guests),
          guestName,
          guestEmail,
          guestPhone,
          specialRequests,
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to create booking");
      setResult(data);
      fetch("/api/track", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          event: "booking_created",
          properties: { roomId: selectedRoom.id, total, checkIn, checkOut, guests },
        }),
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to create booking");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (result) {
    return (
      <div className="min-h-screen bg-[#f5ede3] px-4 py-16">
        <div className="mx-auto max-w-3xl rounded-xl bg-white p-8 shadow-lg">
          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-[#3a7d44] text-white">
            <Check className="h-7 w-7" />
          </div>
          <h1 className="text-3xl font-bold text-[#1a3c2a]">Booking held</h1>
          <p className="mt-2 text-[#5c3d2e]">{result.message}</p>
          <div className="mt-8 grid gap-4 rounded-lg bg-[#f5ede3] p-6 sm:grid-cols-2">
            <p><strong>Reference:</strong> {result.booking.id}</p>
            <p><strong>Room:</strong> {result.booking.room}</p>
            <p><strong>Dates:</strong> {checkIn} to {checkOut}</p>
            <p><strong>Total:</strong> ₹{result.booking.totalAmount.toLocaleString("en-IN")}</p>
            <p><strong>Status:</strong> {result.booking.status}</p>
            <p><strong>Payment:</strong> Pay at property / manual confirmation</p>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/rooms" className="btn-outline text-center">
              View More Rooms
            </Link>
            <Link href="/contact" className="btn-primary text-center">
              Contact Reservations
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5ede3]">
      <div className="bg-gradient-to-r from-[#1a3c2a] to-[#3a7d44] py-12 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold">Complete Your Booking</h1>
          <p className="mt-2 text-[#d4a545]">Your room is checked against live availability before it is held.</p>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 lg:grid-cols-3 lg:px-8">
        <form onSubmit={submitBooking} className="lg:col-span-2 rounded-xl bg-white p-8 shadow-lg">
          <h2 className="mb-6 text-2xl font-bold text-[#1a3c2a]">Guest Details</h2>
          {error && <div className="mb-5 rounded-lg border border-red-300 bg-red-50 p-4 text-red-700">{error}</div>}
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-[#1a3c2a]">Full Name *</span>
              <input value={guestName} onChange={(e) => setGuestName(e.target.value)} required className="w-full rounded-lg border-2 border-[#d4a545] px-4 py-3" />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-[#1a3c2a]">Phone *</span>
              <input value={guestPhone} onChange={(e) => setGuestPhone(e.target.value)} required className="w-full rounded-lg border-2 border-[#d4a545] px-4 py-3" />
            </label>
            <label className="block sm:col-span-2">
              <span className="mb-2 block text-sm font-semibold text-[#1a3c2a]">Email</span>
              <input type="email" value={guestEmail} onChange={(e) => setGuestEmail(e.target.value)} className="w-full rounded-lg border-2 border-[#d4a545] px-4 py-3" />
            </label>
            <label className="block sm:col-span-2">
              <span className="mb-2 block text-sm font-semibold text-[#1a3c2a]">Special Requests</span>
              <textarea value={specialRequests} onChange={(e) => setSpecialRequests(e.target.value)} rows={4} className="w-full rounded-lg border-2 border-[#d4a545] px-4 py-3" />
            </label>
          </div>
          <button disabled={isSubmitting} className="btn-primary mt-8 w-full disabled:opacity-60">
            {isSubmitting ? "Holding Booking..." : "Hold Booking"}
          </button>
        </form>

        <aside className="rounded-xl bg-white p-8 shadow-lg">
          <h2 className="text-xl font-bold text-[#1a3c2a]">{selectedRoom.name}</h2>
          <p className="mt-2 text-[#5c3d2e]">{selectedRoom.description}</p>
          <div className="mt-6 space-y-3 border-y border-gray-200 py-6 text-[#2b1d14]">
            <p className="flex items-center gap-2"><Calendar className="h-5 w-5 text-[#3a7d44]" /> {checkIn} to {checkOut}</p>
            <p className="flex items-center gap-2"><Users className="h-5 w-5 text-[#3a7d44]" /> {guests} guests</p>
          </div>
          <div className="mt-6 space-y-2">
            <div className="flex justify-between"><span>₹{selectedRoom.pricePerNight.toLocaleString("en-IN")} x {nights} nights</span><span>₹{total.toLocaleString("en-IN")}</span></div>
            <div className="flex justify-between text-sm text-[#5c3d2e]"><span>Taxes/payment</span><span>Handled in console</span></div>
            <div className="flex justify-between border-t pt-4 text-xl font-bold text-[#1a3c2a]"><span>Total</span><span>₹{total.toLocaleString("en-IN")}</span></div>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default function BookingPage() {
  return (
    <Suspense fallback={<div className="p-10">Loading booking...</div>}>
      <BookingContent />
    </Suspense>
  );
}
