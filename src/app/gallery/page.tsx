export default function GalleryPage() {
  const categories = [
    {
      name: "Rooms",
      icon: "🛏️",
      images: ["🌲", "🌳", "🏠", "☀️"],
    },
    {
      name: "Nature",
      icon: "🌿",
      images: ["🌲", "🦁", "🦅", "🌅"],
    },
    {
      name: "Dining",
      icon: "🍽️",
      images: ["🍽️", "🍜", "☕", "🥘"],
    },
    {
      name: "Events",
      icon: "🎉",
      images: ["💒", "🎂", "👥", "🎊"],
    },
  ];

  return (
    <div className="min-h-screen bg-[#f5ede3]">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#1a3c2a] to-[#3a7d44] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-3">Gallery</h1>
          <p className="text-[#d4a545] text-lg">
            Explore the beauty of Forest Haven Retreat
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Gallery Grid */}
        {categories.map((category) => (
          <div key={category.name} className="mb-16">
            <div className="flex items-center gap-3 mb-8">
              <span className="text-4xl">{category.icon}</span>
              <h2 className="text-3xl font-bold text-[#1a3c2a]">
                {category.name}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {category.images.map((image, idx) => (
                <div
                  key={idx}
                  className="aspect-square bg-gradient-to-br from-[#d4a545] to-[#1a3c2a] rounded-xl flex items-center justify-center text-8xl cursor-pointer hover:scale-105 transition-transform shadow-lg hover:shadow-xl group"
                >
                  <span className="group-hover:scale-110 transition-transform">
                    {image}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Video Section */}
        <div className="mt-16 pt-16 border-t-2 border-[#d4a545]">
          <h2 className="text-3xl font-bold text-[#1a3c2a] mb-8 text-center">
            Video Gallery
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-[#1a3c2a] to-[#3a7d44] rounded-xl aspect-video flex items-center justify-center text-white cursor-pointer hover:shadow-lg transition-shadow">
              <div className="text-center">
                <div className="text-6xl mb-3">🎬</div>
                <p>Property Flyover</p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#1a3c2a] to-[#3a7d44] rounded-xl aspect-video flex items-center justify-center text-white cursor-pointer hover:shadow-lg transition-shadow">
              <div className="text-center">
                <div className="text-6xl mb-3">🎥</div>
                <p>Guest Testimonials</p>
              </div>
            </div>
          </div>
        </div>

        {/* Photo Features */}
        <div className="mt-16 bg-white rounded-xl p-12 shadow-lg">
          <h2 className="text-3xl font-bold text-[#1a3c2a] mb-8 text-center">
            High-Resolution Photos Available
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-5xl mb-4">📸</div>
              <h3 className="font-bold text-[#1a3c2a] mb-2">
                Professional Photography
              </h3>
              <p className="text-[#5c3d2e]">
                High-quality images for media and publication use
              </p>
            </div>

            <div>
              <div className="text-5xl mb-4">🎬</div>
              <h3 className="font-bold text-[#1a3c2a] mb-2">
                Drone Footage
              </h3>
              <p className="text-[#5c3d2e]">
                Stunning aerial views of the property and surroundings
              </p>
            </div>

            <div>
              <div className="text-5xl mb-4">📥</div>
              <h3 className="font-bold text-[#1a3c2a] mb-2">
                Download Available
              </h3>
              <p className="text-[#5c3d2e]">
                Request high-res images for your needs
              </p>
            </div>
          </div>

          <div className="text-center mt-8">
            <a href="mailto:media@foresthavenretreat.com" className="btn-primary">
              Request Media Kit
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
