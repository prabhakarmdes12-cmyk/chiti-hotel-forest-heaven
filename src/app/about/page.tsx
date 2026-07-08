import Link from "next/link";

export default function AboutPage() {
  const values = [
    {
      title: "Sustainability",
      icon: "♻️",
      description:
        "We're committed to eco-friendly practices and forest conservation",
    },
    {
      title: "Authenticity",
      icon: "🎯",
      description:
        "Genuine experiences that connect you with local culture and nature",
    },
    {
      title: "Excellence",
      icon: "⭐",
      description:
        "Premium hospitality and attention to every detail of your stay",
    },
    {
      title: "Community",
      icon: "👥",
      description:
        "Supporting local communities and sustainable livelihoods",
    },
  ];

  const teamMembers = [
    {
      name: "Rajesh Kumar",
      role: "Founder & Managing Director",
      icon: "👨‍💼",
      bio: "15+ years in hospitality industry",
    },
    {
      name: "Priya Sharma",
      role: "Director of Operations",
      icon: "👩‍💼",
      bio: "Expert in guest experience management",
    },
    {
      name: "Amit Patel",
      role: "Head Chef",
      icon: "👨‍🍳",
      bio: "Culinary expert specializing in regional cuisine",
    },
    {
      name: "Neha Singh",
      role: "Head of Experiences",
      icon: "👩‍🏫",
      bio: "Adventure and wellness program specialist",
    },
  ];

  const achievements = [
    {
      number: "500+",
      label: "Happy Guests",
      icon: "😊",
    },
    {
      number: "50+",
      label: "5-Star Reviews",
      icon: "⭐",
    },
    {
      number: "25",
      label: "Rooms & Suites",
      icon: "🛏️",
    },
    {
      number: "10",
      label: "Experiences",
      icon: "🎯",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f5ede3]">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#1a3c2a] to-[#3a7d44] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-3">About Us</h1>
          <p className="text-[#d4a545] text-lg">
            Our Story, Mission, and Values
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Our Story */}
        <section className="mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-[#1a3c2a] mb-6">
                Our Story
              </h2>
              <p className="text-[#2b1d14] mb-4 leading-relaxed">
                Forest Haven Retreat was born from a dream to create a sanctuary
                where nature and comfort coexist harmoniously. In 2020, our founder
                Rajesh Kumar envisioned a luxury hotel that would celebrate the
                pristine beauty of Jharkhand's Sal forests while maintaining the
                highest standards of hospitality.
              </p>
              <p className="text-[#2b1d14] mb-4 leading-relaxed">
                What started as a small vision has grown into a thriving retreat
                that welcomes guests from around the world. We remain committed to
                preserving the forest ecosystem while providing unforgettable
                experiences.
              </p>
              <p className="text-[#2b1d14] leading-relaxed">
                Today, Forest Haven Retreat stands as a testament to sustainable
                luxury and authentic hospitality in the heart of nature.
              </p>
            </div>

            <div className="bg-gradient-to-br from-[#d4a545] to-[#1a3c2a] rounded-xl h-96 flex items-center justify-center text-white">
              <div className="text-center">
                <div className="text-9xl mb-4">🌲</div>
                <p className="text-2xl font-bold">Forest Haven</p>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-[#1a3c2a] mb-4">
                Our Mission
              </h3>
              <p className="text-[#2b1d14] leading-relaxed">
                To provide exceptional hospitality experiences that honor and
                celebrate nature, while supporting local communities and
                environmental conservation. We strive to be the premier eco-conscious
                retreat destination in Jharkhand.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-[#1a3c2a] mb-4">
                Our Vision
              </h3>
              <p className="text-[#2b1d14] leading-relaxed">
                To become a globally recognized symbol of sustainable luxury and
                responsible tourism, inspiring guests to appreciate and protect our
                planet's precious ecosystems while enjoying world-class hospitality.
              </p>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-[#1a3c2a] mb-12 text-center">
            Our Core Values
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl p-8 shadow-lg text-center hover:shadow-xl transition-shadow"
              >
                <div className="text-5xl mb-4">{value.icon}</div>
                <h3 className="text-lg font-bold text-[#1a3c2a] mb-3">
                  {value.title}
                </h3>
                <p className="text-[#5c3d2e]">{value.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Achievements */}
        <section className="mb-16 bg-gradient-to-r from-[#1a3c2a] to-[#3a7d44] rounded-xl p-12 text-white">
          <h2 className="text-3xl font-bold mb-12 text-center">Our Achievements</h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {achievements.map((achievement, idx) => (
              <div key={idx} className="text-center">
                <div className="text-5xl mb-4">{achievement.icon}</div>
                <p className="text-3xl md:text-4xl font-bold mb-2">
                  {achievement.number}
                </p>
                <p className="text-[#d4a545]">{achievement.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Team */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-[#1a3c2a] mb-12 text-center">
            Our Leadership Team
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl p-8 shadow-lg text-center hover:shadow-xl transition-shadow"
              >
                <div className="text-6xl mb-4">{member.icon}</div>
                <h3 className="text-lg font-bold text-[#1a3c2a] mb-1">
                  {member.name}
                </h3>
                <p className="text-[#d4a545] font-semibold mb-3">{member.role}</p>
                <p className="text-sm text-[#5c3d2e]">{member.bio}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Sustainability */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-[#1a3c2a] mb-8 text-center">
            Our Sustainability Initiatives
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[#d4a545]/20 border-2 border-[#d4a545] rounded-xl p-8">
              <h3 className="text-xl font-bold text-[#1a3c2a] mb-4">
                Environmental Conservation
              </h3>
              <ul className="space-y-3 text-[#2b1d14]">
                <li>✓ 100% renewable energy sources</li>
                <li>✓ Rainwater harvesting system</li>
                <li>✓ Organic waste management</li>
                <li>✓ Forest regeneration programs</li>
                <li>✓ Wildlife protection initiatives</li>
              </ul>
            </div>

            <div className="bg-[#3a7d44]/20 border-2 border-[#3a7d44] rounded-xl p-8">
              <h3 className="text-xl font-bold text-[#1a3c2a] mb-4">
                Community Engagement
              </h3>
              <ul className="space-y-3 text-[#2b1d14]">
                <li>✓ Local staff employment</li>
                <li>✓ Skill development programs</li>
                <li>✓ Village support initiatives</li>
                <li>✓ Fair trade practices</li>
                <li>✓ Education scholarships</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Awards */}
        <section className="bg-white rounded-xl p-12 shadow-lg">
          <h2 className="text-3xl font-bold text-[#1a3c2a] mb-8 text-center">
            Awards & Recognition
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-5xl mb-3">🏆</div>
              <p className="font-semibold text-[#1a3c2a] mb-2">
                Best Eco-Hotel 2023
              </p>
              <p className="text-sm text-[#5c3d2e]">Jharkhand Tourism Awards</p>
            </div>

            <div className="text-center">
              <div className="text-5xl mb-3">⭐</div>
              <p className="font-semibold text-[#1a3c2a] mb-2">
                Guest Choice Award
              </p>
              <p className="text-sm text-[#5c3d2e]">Travel Review Platform</p>
            </div>

            <div className="text-center">
              <div className="text-5xl mb-3">🌱</div>
              <p className="font-semibold text-[#1a3c2a] mb-2">
                Green Certification
              </p>
              <p className="text-sm text-[#5c3d2e]">India Green Hotel Council</p>
            </div>
          </div>
        </section>
      </div>

      {/* CTA */}
      <section className="bg-gradient-to-r from-[#1a3c2a] to-[#3a7d44] text-white py-12 mt-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Experience Forest Haven Retreat
          </h2>
          <p className="text-[#d4a545] mb-6 text-lg">
            Join us and be part of our sustainability journey
          </p>
          <Link href="/rooms" className="btn-secondary inline-block">
            Book Your Stay
          </Link>
        </div>
      </section>
    </div>
  );
}
