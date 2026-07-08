"use client";

import { useState } from "react";
import { Calendar, Users } from "lucide-react";

export default function QuickBook() {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");

  const handleSearch = () => {
    if (checkIn && checkOut && guests) {
      const params = new URLSearchParams({
        checkIn,
        checkOut,
        guests,
      });
      window.location.href = `/rooms?${params.toString()}`;
    }
  };

  return (
    <section className="relative -mt-32 mb-16 z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="card-glass border-2 border-[#d4a545]">
        <h3 className="text-2xl font-bold text-[#1a3c2a] mb-6 text-center">
          Find Your Perfect Room
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Check-in */}
          <div className="relative">
            <label className="block text-sm font-semibold text-[#1a3c2a] mb-2">
              Check-in Date
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-3 w-5 h-5 text-[#d4a545]" />
              <input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border-2 border-[#d4a545] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3a7d44]"
              />
            </div>
          </div>

          {/* Check-out */}
          <div>
            <label className="block text-sm font-semibold text-[#1a3c2a] mb-2">
              Check-out Date
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-3 w-5 h-5 text-[#d4a545]" />
              <input
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border-2 border-[#d4a545] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3a7d44]"
              />
            </div>
          </div>

          {/* Guests */}
          <div>
            <label className="block text-sm font-semibold text-[#1a3c2a] mb-2">
              Guests
            </label>
            <div className="relative">
              <Users className="absolute left-3 top-3 w-5 h-5 text-[#d4a545]" />
              <select
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border-2 border-[#d4a545] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3a7d44] appearance-none"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                  <option key={num} value={num}>
                    {num} {num === 1 ? "Guest" : "Guests"}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Search Button */}
          <div className="flex items-end">
            <button
              onClick={handleSearch}
              disabled={!checkIn || !checkOut}
              className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Search Rooms
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
