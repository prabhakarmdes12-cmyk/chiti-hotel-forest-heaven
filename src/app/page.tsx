import Hero from "@/components/Hero";
import QuickBook from "@/components/QuickBook";
import FeaturedRooms from "@/components/FeaturedRooms";
import FeaturedExperiences from "@/components/FeaturedExperiences";
import Testimonials from "@/components/Testimonials";

export default function Home() {
  return (
    <>
      <Hero />
      <QuickBook />
      <FeaturedRooms />
      <FeaturedExperiences />
      <Testimonials />

      {/* Special Offers Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-[#1a3c2a] to-[#3a7d44]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Special Offers & Packages
          </h2>
          <p className="text-xl text-[#d4a545] mb-8">
            Get up to 20% off on advance bookings and group packages
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 text-white">
              <div className="text-4xl mb-3">🎉</div>
              <h3 className="text-lg font-semibold mb-2">Early Bird</h3>
              <p className="text-sm">Book 60 days in advance & save 15%</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 text-white">
              <div className="text-4xl mb-3">👥</div>
              <h3 className="text-lg font-semibold mb-2">Group Package</h3>
              <p className="text-sm">Groups of 6+ get exclusive discounts</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 text-white">
              <div className="text-4xl mb-3">🌙</div>
              <h3 className="text-lg font-semibold mb-2">Monsoon Special</h3>
              <p className="text-sm">Enjoy lush greenery with special rates</p>
            </div>
          </div>
          <a href="/contact" className="btn-secondary inline-block">
            Enquire Now
          </a>
        </div>
      </section>
    </>
  );
}
