import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative h-[600px] md:h-screen bg-gradient-to-b from-[#0d1f16] to-[#1a3c2a] overflow-hidden flex items-center justify-center">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#d4a545] rounded-full mix-blend-multiply filter blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#3a7d44] rounded-full mix-blend-multiply filter blur-3xl"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6 inline-block">
          <span className="text-[#d4a545] text-lg font-semibold tracking-widest">
            WELCOME TO
          </span>
        </div>

        <h1
          className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6 leading-tight"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Forest Haven <br /> Retreat
        </h1>

        <p
          className="text-xl sm:text-2xl mb-8 text-[#d4a545] font-light"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          Where Nature Meets Comfort
        </p>

        <p className="text-gray-300 text-lg mb-10 max-w-2xl mx-auto">
          Escape to our luxury eco-conscious retreat nestled in the heart of Sal
          forests. Experience tranquility, adventure, and authentic hospitality.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/rooms" className="btn-primary text-lg inline-flex items-center justify-center gap-2">
            Book Your Stay <ArrowRight className="w-5 h-5" />
          </Link>
          <a href="#featured" className="btn-outline text-lg inline-flex items-center justify-center gap-2 bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#1a3c2a]">
            Explore Experiences <ArrowRight className="w-5 h-5" />
          </a>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-white rounded-full animate-bounce"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
