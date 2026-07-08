import Link from "next/link";
import { Clock, Users, MapPin } from "lucide-react";

export default function ExperiencesPage() {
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
    },
  ];

  return (
    <div className="min-h-screen bg-[#f5ede3]">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#1a3c2a] to-[#3a7d44] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-3">Experiences</h1>
          <p className="text-[#d4a545] text-lg">
            Create unforgettable memories in nature
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Intro */}
        <div className="text-center mb-12 max-w-3xl mx-auto">
          <p className="text-[#2b1d14] text-lg leading-relaxed">
            Beyond comfortable accommodations, Forest Haven offers immersive
            experiences that connect you with nature, culture, and wellness. Each
            experience is carefully curated to provide authentic memories.
          </p>
        </div>

        {/* Experiences Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {experiences.map((exp) => (
            <Link key={exp.id} href={`/experiences/${exp.slug}`}>
              <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group cursor-pointer h-full flex flex-col">
                {/* Image */}
                <div className="h-56 bg-gradient-to-br from-[#1a3c2a] to-[#3a7d44] flex items-center justify-center relative overflow-hidden">
                  <div className="text-8xl group-hover:scale-125 transition-transform duration-300">
                    {exp.image}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-[#1a3c2a] mb-2 group-hover:text-[#3a7d44] transition-colors">
                    {exp.title}
                  </h3>
                  <p className="text-[#5c3d2e] text-sm mb-4 flex-1">
                    {exp.description}
                  </p>

                  {/* Details Grid */}
                  <div className="space-y-2 mb-6 pb-6 border-b border-gray-200 text-sm text-[#2b1d14]">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-[#d4a545]" />
                      <span>{exp.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-[#d4a545]" />
                      <span>Up to {exp.maxGuests} guests</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#d4a545]" />
                      <span className="text-xs">Available daily</span>
                    </div>
                  </div>

                  {/* Price & CTA */}
                  <div className="flex items-center justify-between">
                    <p className="text-2xl font-bold text-[#1a3c2a]">
                      ₹{exp.price.toLocaleString("en-IN")}
                    </p>
                    <span className="text-[#3a7d44] font-semibold group-hover:text-[#1a3c2a] transition-colors">
                      Details →
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-[#1a3c2a] to-[#3a7d44] text-white py-12 mt-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Can't find the perfect experience?
          </h2>
          <p className="text-[#d4a545] mb-6">
            We can customize any experience to match your preferences and group size
          </p>
          <Link href="/contact" className="btn-secondary inline-block">
            Request Custom Experience
          </Link>
        </div>
      </section>
    </div>
  );
}
