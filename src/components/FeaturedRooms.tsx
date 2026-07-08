import Link from "next/link";
import { Star, Users, Wifi } from "lucide-react";

export default function FeaturedRooms() {
  const featuredRooms = [
    {
      id: 1,
      name: "Forest View Suite",
      slug: "forest-view-suite",
      type: "Suite",
      price: 8500,
      capacity: 4,
      image: "🌲",
      description: "Spacious suite with panoramic forest views and private balcony",
      amenities: ["King Bed", "WiFi", "AC", "Balcony", "Ensuite Bath"],
      rating: 4.8,
    },
    {
      id: 2,
      name: "Deluxe Room",
      slug: "deluxe-room",
      type: "Deluxe",
      price: 5000,
      capacity: 2,
      image: "🛏️",
      description: "Luxury room with premium furnishings and forest atmosphere",
      amenities: ["Queen Bed", "WiFi", "AC", "Garden View", "Bath"],
      rating: 4.7,
    },
    {
      id: 3,
      name: "Garden View Cottage",
      slug: "garden-view-cottage",
      type: "Garden View",
      price: 6500,
      capacity: 3,
      image: "🌺",
      description: "Charming cottage surrounded by lush gardens and nature trails",
      amenities: ["Double Bed", "WiFi", "AC", "Garden Access", "Patio"],
      rating: 4.9,
    },
  ];

  return (
    <section id="featured" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="section-title">Featured Rooms</h2>
          <p className="section-subtitle">Experience luxury in nature</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredRooms.map((room) => (
            <div
              key={room.id}
              className="room-card group cursor-pointer overflow-hidden"
            >
              {/* Image */}
              <div className="relative h-64 bg-gradient-to-br from-[#d4a545] to-[#1a3c2a] flex items-center justify-center overflow-hidden">
                <div className="text-8xl group-hover:scale-110 transition-transform duration-300">
                  {room.image}
                </div>
                <div className="absolute top-4 right-4 bg-[#d4a545] text-[#1a3c2a] px-3 py-1 rounded-full text-sm font-semibold">
                  {room.type}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-xl font-bold text-[#1a3c2a]">
                      {room.name}
                    </h3>
                    <p className="text-sm text-[#5c3d2e]">{room.description}</p>
                  </div>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-4">
                  <Star className="w-4 h-4 fill-[#d4a545] text-[#d4a545]" />
                  <span className="text-sm font-semibold text-[#1a3c2a]">
                    {room.rating}
                  </span>
                  <span className="text-xs text-[#5c3d2e]">(128 reviews)</span>
                </div>

                {/* Amenities */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {room.amenities.slice(0, 3).map((amenity, idx) => (
                    <span
                      key={idx}
                      className="text-xs bg-[#f5ede3] text-[#1a3c2a] px-2 py-1 rounded"
                    >
                      {amenity}
                    </span>
                  ))}
                </div>

                {/* Capacity & Price */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-1 text-[#5c3d2e]">
                    <Users className="w-4 h-4" />
                    <span className="text-sm">Up to {room.capacity} guests</span>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-[#5c3d2e]">From</p>
                    <p className="text-2xl font-bold text-[#1a3c2a]">
                      ₹{room.price.toLocaleString("en-IN")}
                    </p>
                  </div>
                </div>

                {/* CTA */}
                <Link
                  href={`/rooms/${room.slug}`}
                  className="w-full btn-primary text-center block"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/rooms" className="btn-secondary inline-block">
            View All Rooms
          </Link>
        </div>
      </div>
    </section>
  );
}
