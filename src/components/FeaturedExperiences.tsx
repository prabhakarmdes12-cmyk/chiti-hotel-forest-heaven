import Link from "next/link";
import { Clock, Users, MapPin } from "lucide-react";

export default function FeaturedExperiences() {
  const experiences = [
    {
      id: 1,
      title: "Jungle Safari",
      slug: "jungle-safari",
      price: 2500,
      duration: "3 hours",
      maxGuests: 8,
      image: "🦁",
      description: "Guided safari through pristine forests to spot wildlife and birds",
    },
    {
      id: 2,
      title: "Village Walk",
      slug: "village-walk",
      price: 1500,
      duration: "2 hours",
      maxGuests: 10,
      image: "🚶",
      description: "Connect with local culture and traditions in nearby villages",
    },
    {
      id: 3,
      title: "Bonfire Night",
      slug: "bonfire-night",
      price: 3000,
      duration: "4 hours",
      maxGuests: 20,
      image: "🔥",
      description: "Cozy evening with campfire, local music, and authentic cuisine",
    },
    {
      id: 4,
      title: "Yoga Retreat",
      slug: "yoga-retreat",
      price: 2000,
      duration: "2 hours",
      maxGuests: 15,
      image: "🧘",
      description: "Morning or sunset yoga sessions amidst nature and tranquility",
    },
    {
      id: 5,
      title: "Bird Watching",
      slug: "bird-watching",
      price: 1800,
      duration: "2.5 hours",
      maxGuests: 6,
      image: "🦅",
      description: "Spot rare and endemic bird species with expert naturalists",
    },
    {
      id: 6,
      title: "Cooking Class",
      slug: "cooking-class",
      price: 2200,
      duration: "2.5 hours",
      maxGuests: 8,
      image: "👨‍🍳",
      description: "Learn traditional Jharkhand recipes from our expert chefs",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-[#f5ede3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="section-title">Unforgettable Experiences</h2>
          <p className="section-subtitle">Create lasting memories in nature</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {experiences.map((exp) => (
            <div
              key={exp.id}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 group cursor-pointer"
            >
              {/* Image */}
              <div className="h-48 bg-gradient-to-br from-[#1a3c2a] to-[#3a7d44] flex items-center justify-center relative overflow-hidden">
                <div className="text-7xl group-hover:scale-125 transition-transform duration-300">
                  {exp.image}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-[#1a3c2a] mb-2">
                  {exp.title}
                </h3>
                <p className="text-[#5c3d2e] text-sm mb-4">{exp.description}</p>

                {/* Details */}
                <div className="space-y-2 mb-6 text-sm text-[#2b1d14]">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#d4a545]" />
                    <span>{exp.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-[#d4a545]" />
                    <span>Up to {exp.maxGuests} guests</span>
                  </div>
                </div>

                {/* Price & CTA */}
                <div className="flex items-center justify-between">
                  <p className="text-2xl font-bold text-[#1a3c2a]">
                    ₹{exp.price.toLocaleString("en-IN")}
                  </p>
                  <Link
                    href={`/experiences/${exp.slug}`}
                    className="text-[#3a7d44] font-semibold hover:text-[#1a3c2a] transition-colors"
                  >
                    Book →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/experiences" className="btn-primary">
            Explore All Experiences
          </Link>
        </div>
      </div>
    </section>
  );
}
