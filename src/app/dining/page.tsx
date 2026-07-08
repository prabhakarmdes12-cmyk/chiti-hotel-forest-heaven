import { MapPin, Clock, Users } from "lucide-react";

export default function DiningPage() {
  const restaurants = [
    {
      id: 1,
      name: "The Canopy Restaurant",
      tagline: "Multi-cuisine dining experience",
      image: "🍽️",
      description:
        "Our signature restaurant offers a diverse menu featuring Indian, Continental, and local Jharkhand cuisine. Enjoy meals on our terrace overlooking the forest.",
      specialities: [
        "North Indian curries",
        "Traditional Jharkhand thalis",
        "International cuisines",
        "Fresh seafood",
      ],
      timing: "7:00 AM - 10:30 PM",
      cuisine: "Multi-cuisine",
      capacity: 80,
    },
    {
      id: 2,
      name: "The Forest Bar",
      tagline: "Craft cocktails & lounge",
      image: "🍹",
      description:
        "Unwind in our cozy bar with crafted cocktails, premium spirits, and a curated selection of wines. Live music on weekends.",
      specialities: [
        "Signature cocktails",
        "Premium whiskeys",
        "Wine selection",
        "Local brews",
      ],
      timing: "5:00 PM - 11:00 PM",
      cuisine: "Bar & Lounge",
      capacity: 50,
    },
  ];

  const menus = [
    {
      category: "Breakfast",
      items: [
        "Masala Dosa - ₹250",
        "Paneer Paratha - ₹200",
        "Continental Breakfast - ₹350",
        "South Indian Idli & Sambar - ₹150",
      ],
    },
    {
      category: "Lunch & Dinner",
      items: [
        "Jharkhand Litti Chokha - ₹220",
        "Butter Chicken - ₹320",
        "Fish Curry - ₹380",
        "Dal Baati & Churma - ₹280",
      ],
    },
    {
      category: "Beverages",
      items: [
        "Fresh Lime Soda - ₹80",
        "Herbal Tea - ₹60",
        "Coffee - ₹100",
        "Organic Lassi - ₹120",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-[#f5ede3]">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#1a3c2a] to-[#3a7d44] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-3">Dining</h1>
          <p className="text-[#d4a545] text-lg">
            Culinary experiences in the heart of nature
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Intro */}
        <div className="text-center mb-12 max-w-3xl mx-auto">
          <p className="text-[#2b1d14] text-lg leading-relaxed mb-4">
            Our restaurants offer authentic flavors and innovative dishes prepared
            with the finest ingredients. From traditional Jharkhand cuisine to
            international delights, every meal is a celebration.
          </p>
        </div>

        {/* Restaurants */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {restaurants.map((restaurant) => (
            <div
              key={restaurant.id}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
            >
              {/* Image */}
              <div className="h-64 bg-gradient-to-br from-[#d4a545] to-[#1a3c2a] flex items-center justify-center">
                <div className="text-9xl">{restaurant.image}</div>
              </div>

              {/* Content */}
              <div className="p-8">
                <h3 className="text-2xl font-bold text-[#1a3c2a] mb-1">
                  {restaurant.name}
                </h3>
                <p className="text-[#d4a545] font-semibold mb-4">
                  {restaurant.tagline}
                </p>
                <p className="text-[#2b1d14] mb-6">{restaurant.description}</p>

                {/* Details */}
                <div className="space-y-3 mb-6 pb-6 border-b border-gray-200">
                  <div className="flex items-center gap-2 text-[#2b1d14]">
                    <Clock className="w-5 h-5 text-[#d4a545]" />
                    <span>{restaurant.timing}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[#2b1d14]">
                    <Users className="w-5 h-5 text-[#d4a545]" />
                    <span>Capacity: {restaurant.capacity} guests</span>
                  </div>
                  <p className="text-sm text-[#5c3d2e]">
                    <span className="font-semibold">Cuisine:</span>{" "}
                    {restaurant.cuisine}
                  </p>
                </div>

                {/* Specialities */}
                <div>
                  <h4 className="font-semibold text-[#1a3c2a] mb-3">Specialities</h4>
                  <ul className="space-y-2">
                    {restaurant.specialities.map((item, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-[#2b1d14]">
                        <span className="w-2 h-2 bg-[#d4a545] rounded-full"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Sample Menu */}
        <div className="bg-white rounded-xl p-8 shadow-lg mb-12">
          <h2 className="text-3xl font-bold text-[#1a3c2a] mb-8 text-center">
            Sample Menu
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {menus.map((menu, idx) => (
              <div key={idx}>
                <h3 className="text-xl font-bold text-[#1a3c2a] mb-4 pb-4 border-b-2 border-[#d4a545]">
                  {menu.category}
                </h3>
                <ul className="space-y-3">
                  {menu.items.map((item, itemIdx) => (
                    <li
                      key={itemIdx}
                      className="text-[#2b1d14] flex justify-between items-center"
                    >
                      <span>{item.split(" - ")[0]}</span>
                      <span className="text-[#d4a545] font-semibold">
                        {item.split(" - ")[1]}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Dining Services */}
        <div>
          <h2 className="text-3xl font-bold text-[#1a3c2a] mb-8 text-center">
            Special Dining Services
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-[#1a3c2a] to-[#3a7d44] rounded-xl p-8 text-white">
              <div className="text-5xl mb-4">🍽️</div>
              <h3 className="text-2xl font-bold mb-3">Private Dining</h3>
              <p className="mb-4">
                Host your intimate gatherings in our private dining room with
                personalized menus and dedicated service.
              </p>
              <ul className="space-y-2 text-sm opacity-90">
                <li>✓ Custom menus available</li>
                <li>✓ Perfect for celebrations</li>
                <li>✓ Intimate ambiance</li>
                <li>✓ Dedicated service staff</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-[#d4a545] to-[#5c3d2e] rounded-xl p-8 text-white">
              <div className="text-5xl mb-4">🌙</div>
              <h3 className="text-2xl font-bold mb-3">In-Room Dining</h3>
              <p className="mb-4">
                Enjoy fine dining in the comfort of your room. Our room service
                operates 24/7 with extensive menu options.
              </p>
              <ul className="space-y-2 text-sm opacity-90">
                <li>✓ 24/7 service</li>
                <li>✓ Hot meals guaranteed</li>
                <li>✓ Customizable orders</li>
                <li>✓ Express breakfast available</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Reservation CTA */}
      <section className="bg-white py-12 mt-12 border-t-2 border-[#d4a545]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-[#1a3c2a] mb-4">
            Make a Reservation
          </h2>
          <p className="text-[#5c3d2e] mb-6">
            Book your table in advance for the best experience
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+918888888888" className="btn-primary">
              Call: +91 8888 888 888
            </a>
            <a
              href="https://wa.me/918888888888"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              WhatsApp Reservation
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
