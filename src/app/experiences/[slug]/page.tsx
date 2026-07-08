"use client";

import { useState } from "react";
import Link from "next/link";
import { Clock, Users, MapPin, Phone, Check } from "lucide-react";

const experiencesData: Record<string, any> = {
  "jungle-safari": {
    title: "Jungle Safari",
    price: 2500,
    duration: "3 hours",
    maxGuests: 8,
    image: "🦁",
    description: "Guided safari through pristine forests to spot wildlife and birds",
    details:
      "Experience the thrill of exploring the Sal forest with expert naturalists. Spot various wildlife including deer, wild boar, and if you're lucky, leopards!",
    highlights: [
      "Expert naturalist guide",
      "Binoculars provided",
      "Photo opportunities",
      "Light snacks included",
    ],
    timing: "6:00 AM - 9:00 AM or 4:00 PM - 7:00 PM",
    bestTime: "Monsoon (June-September) or Winter (November-February)",
    whatToExpect: [
      "Early morning start for optimal wildlife spotting",
      "Guided walk through forest trails",
      "Binoculars for detailed wildlife observation",
      "Expert commentary on flora and fauna",
      "Photography stops at scenic viewpoints",
    ],
    included: [
      "Professional guide",
      "Binoculars (single and telescope)",
      "Bottled water",
      "Light refreshments",
      "Safari vehicle (if needed)",
    ],
    bringAlong: [
      "Comfortable hiking shoes",
      "Light, neutral-colored clothing",
      "Camera with zoom lens",
      "Sun protection",
      "Insect repellent",
    ],
  },
  "village-walk": {
    title: "Village Walk",
    price: 1500,
    duration: "2 hours",
    maxGuests: 10,
    image: "🚶",
    description: "Connect with local culture and traditions in nearby villages",
    details:
      "Immerse yourself in the local culture by visiting nearby villages, meeting locals, and learning about traditional Jharkhand lifestyle.",
    highlights: [
      "Local guide",
      "Meet village families",
      "Traditional refreshments",
      "Cultural exchange",
    ],
    timing: "8:00 AM - 10:00 AM or 3:00 PM - 5:00 PM",
    bestTime: "Year-round",
    whatToExpect: [
      "Welcome in local homes",
      "Learn traditional crafts",
      "Visit local markets",
      "Sample village food",
      "Interact with artisans",
    ],
    included: [
      "Local expert guide",
      "Traditional snacks",
      "Tea/coffee",
      "Craft demonstration",
    ],
    bringAlong: [
      "Comfortable walking shoes",
      "Respectful clothing",
      "Camera",
      "Small gifts (optional)",
    ],
  },
  "bonfire-night": {
    title: "Bonfire Night",
    price: 3000,
    duration: "4 hours",
    maxGuests: 20,
    image: "🔥",
    description: "Cozy evening with campfire, local music, and authentic cuisine",
    details:
      "Gather around a crackling bonfire under the stars. Enjoy local music, traditional stories, and delicious Jharkhand cuisine.",
    highlights: [
      "Live local music",
      "Traditional dinner",
      "S'mores & refreshments",
      "Stargazing",
    ],
    timing: "6:00 PM - 10:00 PM",
    bestTime: "October - March",
    whatToExpect: [
      "Bonfire setup in garden",
      "Live acoustic music",
      "Traditional storytelling",
      "Multi-course dinner",
      "Campfire games and activities",
    ],
    included: [
      "Bonfire setup",
      "Traditional 3-course dinner",
      "Local beverages",
      "Live music",
      "S'mores & desserts",
    ],
    bringAlong: [
      "Warm clothing",
      "Blanket (optional)",
      "Camera",
      "Appetite for adventure",
    ],
  },
  "yoga-retreat": {
    title: "Yoga Retreat",
    price: 2000,
    duration: "2 hours",
    maxGuests: 15,
    image: "🧘",
    description: "Morning or sunset yoga sessions amidst nature and tranquility",
    details:
      "Rejuvenate your mind and body with guided yoga sessions in our beautiful garden setting. Perfect for all skill levels.",
    highlights: [
      "Certified yoga instructor",
      "Yoga mats provided",
      "Meditation session",
      "Herbal tea included",
    ],
    timing: "6:30 AM - 8:30 AM or 5:00 PM - 7:00 PM",
    bestTime: "Year-round",
    whatToExpect: [
      "Warm-up exercises",
      "Guided asana practice",
      "Pranayama (breathing techniques)",
      "Meditation session",
      "Closing relaxation",
    ],
    included: [
      "Yoga mat",
      "Certified instructor",
      "Herbal tea",
      "Comfortable meditation space",
    ],
    bringAlong: [
      "Yoga wear",
      "Water bottle",
      "Towel",
      "Open mind and body",
    ],
  },
  "bird-watching": {
    title: "Bird Watching",
    price: 1800,
    duration: "2.5 hours",
    maxGuests: 6,
    image: "🦅",
    description: "Spot rare and endemic bird species with expert naturalists",
    details:
      "Join our expert ornithologists on a guided bird watching expedition. Spot rare and endemic species in their natural habitat.",
    highlights: [
      "Expert ornithologist",
      "Binoculars & telescopes",
      "Bird identification guide",
      "Photo opportunities",
    ],
    timing: "6:00 AM - 8:30 AM or 4:00 PM - 6:30 PM",
    bestTime: "November - March",
    whatToExpect: [
      "Early morning bird calls",
      "Expert identification training",
      "Spotting rare species",
      "Photography opportunities",
      "Bird behavior insights",
    ],
    included: [
      "Expert ornithologist guide",
      "Binoculars",
      "Telescope",
      "Bird identification guide",
      "Bottled water",
    ],
    bringAlong: [
      "Binoculars (optional)",
      "Camera with zoom lens",
      "Comfortable clothing",
      "Field notebook",
    ],
  },
  "cooking-class": {
    title: "Cooking Class",
    price: 2200,
    duration: "2.5 hours",
    maxGuests: 8,
    image: "👨‍🍳",
    description: "Learn traditional Jharkhand recipes from our expert chefs",
    details:
      "Learn to cook authentic Jharkhand recipes from our experienced chefs. Take home recipes and cooking tips.",
    highlights: [
      "Expert chef instructor",
      "Local ingredients used",
      "Hands-on cooking",
      "Recipe booklet provided",
    ],
    timing: "10:00 AM - 12:30 PM or 4:00 PM - 6:30 PM",
    bestTime: "Year-round",
    whatToExpect: [
      "Market tour (optional)",
      "Ingredient explanation",
      "Hands-on cooking",
      "Tasting session",
      "Recipe sharing",
    ],
    included: [
      "Chef instructor",
      "All ingredients",
      "Recipe booklet",
      "Cooking utensils",
      "Meal tasting",
    ],
    bringAlong: [
      "Apron",
      "Comfortable shoes",
      "Appetite",
      "Pen for notes",
    ],
  },
};

export default function ExperienceDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const experience = experiencesData[params.slug];
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState(1);

  if (!experience) {
    return (
      <div className="min-h-screen bg-[#f5ede3] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-[#1a3c2a] mb-4">
            Experience not found
          </h1>
          <Link href="/experiences" className="btn-primary">
            Back to Experiences
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5ede3]">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#1a3c2a] to-[#3a7d44] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-4">
            <span className="text-5xl">{experience.image}</span>
            <h1 className="text-4xl md:text-5xl font-bold">
              {experience.title}
            </h1>
          </div>
          <p className="text-[#d4a545] text-lg">{experience.description}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Quick Info */}
            <div className="bg-white rounded-xl p-8 shadow-lg mb-8">
              <div className="grid grid-cols-3 gap-6 mb-6">
                <div>
                  <div className="flex items-center gap-2 text-[#d4a545] mb-2">
                    <Clock className="w-5 h-5" />
                    <span className="text-sm font-semibold">Duration</span>
                  </div>
                  <p className="text-[#1a3c2a] font-bold">{experience.duration}</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-[#d4a545] mb-2">
                    <Users className="w-5 h-5" />
                    <span className="text-sm font-semibold">Max Guests</span>
                  </div>
                  <p className="text-[#1a3c2a] font-bold">{experience.maxGuests}</p>
                </div>
                <div>
                  <div className="text-[#d4a545] text-sm font-semibold mb-2">
                    Price
                  </div>
                  <p className="text-[#1a3c2a] font-bold">
                    ₹{experience.price.toLocaleString("en-IN")}
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex-1">
                  <p className="text-sm text-[#5c3d2e] mb-1">Available</p>
                  <p className="font-semibold text-[#1a3c2a]">
                    {experience.timing}
                  </p>
                </div>
                <div className="flex-1">
                  <p className="text-sm text-[#5c3d2e] mb-1">Best Time</p>
                  <p className="font-semibold text-[#1a3c2a]">
                    {experience.bestTime}
                  </p>
                </div>
              </div>
            </div>

            {/* About */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-[#1a3c2a] mb-4">
                About This Experience
              </h2>
              <p className="text-[#2b1d14] leading-relaxed mb-4">
                {experience.details}
              </p>
            </div>

            {/* What to Expect */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-[#1a3c2a] mb-4">
                What to Expect
              </h2>
              <ul className="space-y-3">
                {experience.whatToExpect.map((item: string, idx: number) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-[#3a7d44] flex-shrink-0 mt-1" />
                    <span className="text-[#2b1d14]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* What's Included */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-[#1a3c2a] mb-4">
                What's Included
              </h2>
              <div className="bg-[#f5ede3] rounded-xl p-6">
                <ul className="space-y-2">
                  {experience.included.map((item: string, idx: number) => (
                    <li key={idx} className="flex items-center gap-2 text-[#2b1d14]">
                      <span className="w-2 h-2 bg-[#d4a545] rounded-full"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* What to Bring */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-[#1a3c2a] mb-4">
                What to Bring
              </h2>
              <div className="bg-[#d4a545]/20 border-2 border-[#d4a545] rounded-xl p-6">
                <ul className="space-y-2">
                  {experience.bringAlong.map((item: string, idx: number) => (
                    <li key={idx} className="flex items-center gap-2 text-[#2b1d14]">
                      <span className="w-2 h-2 bg-[#d4a545] rounded-full"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Booking Sidebar */}
          <aside className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-8 sticky top-24">
              <h3 className="text-2xl font-bold text-[#1a3c2a] mb-6">
                Book This Experience
              </h3>

              <form className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-semibold text-[#1a3c2a] mb-2">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-4 py-2 border-2 border-[#d4a545] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3a7d44]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#1a3c2a] mb-2">
                    Number of Guests
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(parseInt(e.target.value))}
                    className="w-full px-4 py-2 border-2 border-[#d4a545] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3a7d44]"
                  >
                    {[...Array(experience.maxGuests)].map((_, i) => (
                      <option key={i + 1} value={i + 1}>
                        {i + 1} {i === 0 ? "Guest" : "Guests"}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="bg-[#f5ede3] rounded-lg p-4">
                  <p className="text-sm text-[#5c3d2e] mb-1">Total Price</p>
                  <p className="text-3xl font-bold text-[#1a3c2a]">
                    ₹{(experience.price * guests).toLocaleString("en-IN")}
                  </p>
                </div>
              </form>

              <button className="w-full btn-primary mb-3">Book Now</button>

              <div className="border-t border-gray-200 pt-6">
                <p className="text-sm text-[#5c3d2e] mb-4">
                  Questions? Contact us directly
                </p>
                <div className="space-y-2">
                  <a
                    href="tel:+918888888888"
                    className="flex items-center gap-2 text-[#3a7d44] font-semibold hover:text-[#1a3c2a]"
                  >
                    <Phone className="w-5 h-5" />
                    +91 8888 888 888
                  </a>
                  <a
                    href="https://wa.me/918888888888"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-[#3a7d44] font-semibold hover:text-[#1a3c2a]"
                  >
                    💬 WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
