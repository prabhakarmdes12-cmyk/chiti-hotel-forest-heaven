import Link from "next/link";

export default function EventsPage() {
  const eventTypes = [
    {
      id: 1,
      title: "Weddings",
      icon: "💒",
      description:
        "Create magical moments for your special day. From intimate ceremonies to grand receptions.",
      capacity: "50-200 guests",
      features: [
        "Multiple venue options",
        "Customizable menus",
        "Experienced event team",
        "Photography support",
        "Decoration services",
        "Sound & lighting",
      ],
    },
    {
      id: 2,
      title: "Corporate Retreats",
      icon: "💼",
      description:
        "Perfect venue for team building, conferences, and leadership workshops.",
      capacity: "20-150 guests",
      features: [
        "Conference facilities",
        "Team activities",
        "Accommodation packages",
        "Catering services",
        "Audio-visual setup",
        "Flexible scheduling",
      ],
    },
    {
      id: 3,
      title: "Birthday Parties",
      icon: "🎂",
      description:
        "Celebrate with nature as your backdrop. Customized themes and activities.",
      capacity: "10-100 guests",
      features: [
        "Custom decoration",
        "Themed activities",
        "Cake & refreshments",
        "Entertainment options",
        "Party games",
        "Photography included",
      ],
    },
    {
      id: 4,
      title: "Photo Shoots",
      icon: "📸",
      description:
        "Stunning natural backdrops for pre-wedding, fashion, and professional shoots.",
      capacity: "Small groups",
      features: [
        "Multiple locations",
        "Professional lighting",
        "Changing rooms",
        "Makeup area",
        "Refreshment included",
        "Parking provided",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-[#f5ede3]">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#1a3c2a] to-[#3a7d44] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-3">Events & Celebrations</h1>
          <p className="text-[#d4a545] text-lg">
            Make your special moments unforgettable
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Intro */}
        <div className="text-center mb-12 max-w-3xl mx-auto">
          <p className="text-[#2b1d14] text-lg leading-relaxed mb-4">
            Whether it's a wedding, corporate retreat, or celebration, Forest Haven
            Retreat provides the perfect setting for your special events. Our expert
            team ensures every detail is perfect.
          </p>
        </div>

        {/* Event Types */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {eventTypes.map((event) => (
            <div
              key={event.id}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-[#1a3c2a] to-[#3a7d44] p-8 text-white">
                <div className="text-5xl mb-3">{event.icon}</div>
                <h3 className="text-2xl font-bold mb-1">{event.title}</h3>
                <p className="text-[#d4a545]">{event.capacity}</p>
              </div>

              {/* Content */}
              <div className="p-8">
                <p className="text-[#2b1d14] mb-6">{event.description}</p>

                <h4 className="font-bold text-[#1a3c2a] mb-4">What We Offer</h4>
                <ul className="space-y-2 mb-6">
                  {event.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-[#2b1d14]">
                      <span className="w-2 h-2 bg-[#d4a545] rounded-full"></span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <button className="w-full btn-primary">Learn More</button>
              </div>
            </div>
          ))}
        </div>

        {/* Why Choose Us */}
        <div className="bg-white rounded-xl p-12 shadow-lg mb-12">
          <h2 className="text-3xl font-bold text-[#1a3c2a] mb-8 text-center">
            Why Choose Forest Haven for Your Events?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-5xl mb-4">🌿</div>
              <h3 className="text-xl font-bold text-[#1a3c2a] mb-3">
                Scenic Locations
              </h3>
              <p className="text-[#5c3d2e]">
                Multiple indoor and outdoor venues with pristine forest backdrops
              </p>
            </div>

            <div className="text-center">
              <div className="text-5xl mb-4">👥</div>
              <h3 className="text-xl font-bold text-[#1a3c2a] mb-3">
                Expert Team
              </h3>
              <p className="text-[#5c3d2e]">
                Experienced event coordinators and staff for seamless execution
              </p>
            </div>

            <div className="text-center">
              <div className="text-5xl mb-4">🍽️</div>
              <h3 className="text-xl font-bold text-[#1a3c2a] mb-3">
                Customized Catering
              </h3>
              <p className="text-[#5c3d2e]">
                Diverse culinary options tailored to your preferences
              </p>
            </div>
          </div>
        </div>

        {/* Enquiry Form */}
        <div className="bg-gradient-to-r from-[#1a3c2a] to-[#3a7d44] rounded-xl p-12 text-white">
          <h2 className="text-3xl font-bold mb-8 text-center">
            Plan Your Event with Us
          </h2>

          <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold mb-2">Your Name</label>
              <input
                type="text"
                placeholder="Full name"
                className="w-full px-4 py-3 bg-white/10 border border-white/30 rounded-lg text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-[#d4a545]"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Email</label>
              <input
                type="email"
                placeholder="your@email.com"
                className="w-full px-4 py-3 bg-white/10 border border-white/30 rounded-lg text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-[#d4a545]"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Phone</label>
              <input
                type="tel"
                placeholder="+91"
                className="w-full px-4 py-3 bg-white/10 border border-white/30 rounded-lg text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-[#d4a545]"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Event Type</label>
              <select className="w-full px-4 py-3 bg-white/10 border border-white/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#d4a545]">
                <option className="bg-[#1a3c2a]">Select event type</option>
                <option className="bg-[#1a3c2a]">Wedding</option>
                <option className="bg-[#1a3c2a]">Corporate Retreat</option>
                <option className="bg-[#1a3c2a]">Birthday Party</option>
                <option className="bg-[#1a3c2a]">Photo Shoot</option>
                <option className="bg-[#1a3c2a]">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Event Date</label>
              <input
                type="date"
                className="w-full px-4 py-3 bg-white/10 border border-white/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#d4a545]"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Guest Count</label>
              <input
                type="number"
                placeholder="Approximate number"
                className="w-full px-4 py-3 bg-white/10 border border-white/30 rounded-lg text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-[#d4a545]"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold mb-2">Message</label>
              <textarea
                placeholder="Tell us about your event..."
                rows={4}
                className="w-full px-4 py-3 bg-white/10 border border-white/30 rounded-lg text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-[#d4a545]"
              ></textarea>
            </div>

            <div className="md:col-span-2">
              <button type="submit" className="w-full btn-secondary">
                Send Enquiry
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
