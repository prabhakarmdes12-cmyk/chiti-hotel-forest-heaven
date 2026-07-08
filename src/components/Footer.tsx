import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1a3c2a] text-[#f5ede3] py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-[#d4a545] rounded-full flex items-center justify-center">
                <span className="text-lg">🌲</span>
              </div>
              <h3 className="text-xl font-bold">Forest Haven</h3>
            </div>
            <p className="text-sm text-[#d4a545] mb-4">Where Nature Meets Comfort</p>
            <p className="text-sm opacity-75">
              Luxury eco-conscious retreat nestled in the Sal forests of Ranchi, Jharkhand.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-[#d4a545]">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/rooms" className="hover:text-[#d4a545] transition-colors">
                  Rooms & Suites
                </Link>
              </li>
              <li>
                <Link href="/experiences" className="hover:text-[#d4a545] transition-colors">
                  Experiences
                </Link>
              </li>
              <li>
                <Link href="/dining" className="hover:text-[#d4a545] transition-colors">
                  Dining
                </Link>
              </li>
              <li>
                <Link href="/events" className="hover:text-[#d4a545] transition-colors">
                  Events
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#d4a545] transition-colors">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-[#d4a545]">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-[#d4a545]" />
                <span>Ranchi, Jharkhand, India</span>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 mt-0.5 flex-shrink-0 text-[#d4a545]" />
                <a href="tel:+918888888888" className="hover:text-[#d4a545] transition-colors">
                  +91 8888 888 888
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 mt-0.5 flex-shrink-0 text-[#d4a545]" />
                <a href="mailto:info@foresthavenretreat.com" className="hover:text-[#d4a545] transition-colors">
                  info@foresthavenretreat.com
                </a>
              </li>
            </ul>
          </div>

          {/* Social & Newsletter */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-[#d4a545]">Follow Us</h4>
            <div className="flex gap-4 mb-6">
              <a href="#" className="hover:text-[#d4a545] transition-colors text-sm">
                Instagram
              </a>
              <a href="#" className="hover:text-[#d4a545] transition-colors text-sm">
                Facebook
              </a>
              <a href="#" className="hover:text-[#d4a545] transition-colors text-sm">
                Twitter
              </a>
            </div>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-3 py-2 rounded bg-[#0d1f16] text-white text-sm placeholder-gray-400 border border-[#d4a545]"
              />
              <button
                type="submit"
                className="bg-[#d4a545] text-[#1a3c2a] px-3 py-2 rounded font-semibold text-sm hover:bg-[#c49535] transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-[#3a7d44] py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-center md:text-left">
            <div>
              <p>© {currentYear} Forest Haven Retreat. All rights reserved.</p>
            </div>
            <div className="flex flex-col md:flex-row md:justify-end gap-4">
              <Link href="/privacy" className="hover:text-[#d4a545] transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-[#d4a545] transition-colors">
                Terms & Conditions
              </Link>
              <Link href="/cancellation" className="hover:text-[#d4a545] transition-colors">
                Cancellation Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
