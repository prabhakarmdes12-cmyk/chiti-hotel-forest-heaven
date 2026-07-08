"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to submit enquiry");

      fetch("/api/track", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          event: "contact_submitted",
          properties: { hasPhone: Boolean(formData.phone) },
        }),
      });

      setSubmitted(true);
      setFormData({ name: "", email: "", phone: "", message: "" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to submit enquiry");
    }
  };

  return (
    <div className="min-h-screen bg-[#f5ede3]">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#1a3c2a] to-[#3a7d44] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-3">Contact Us</h1>
          <p className="text-[#d4a545] text-lg">
            We're here to help and answer any questions you might have
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-16">
          {/* Contact Info */}
          <div className="lg:col-span-1">
            <div className="space-y-8">
              {/* Phone */}
              <div>
                <div className="flex items-start gap-4">
                  <Phone className="w-8 h-8 text-[#d4a545] flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg font-bold text-[#1a3c2a] mb-2">
                      Phone
                    </h3>
                    <a
                      href="tel:+918888888888"
                      className="text-[#2b1d14] hover:text-[#3a7d44] font-semibold mb-1 block"
                    >
                      +91 8888 888 888
                    </a>
                    <p className="text-sm text-[#5c3d2e]">Available 24/7</p>
                  </div>
                </div>
              </div>

              {/* WhatsApp */}
              <div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 text-[#d4a545] text-2xl">💬</div>
                  <div>
                    <h3 className="text-lg font-bold text-[#1a3c2a] mb-2">
                      WhatsApp
                    </h3>
                    <a
                      href="https://wa.me/918888888888"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#2b1d14] hover:text-[#3a7d44] font-semibold mb-1 block"
                    >
                      +91 8888 888 888
                    </a>
                    <p className="text-sm text-[#5c3d2e]">Quick response</p>
                  </div>
                </div>
              </div>

              {/* Email */}
              <div>
                <div className="flex items-start gap-4">
                  <Mail className="w-8 h-8 text-[#d4a545] flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg font-bold text-[#1a3c2a] mb-2">
                      Email
                    </h3>
                    <a
                      href="mailto:info@foresthavenretreat.com"
                      className="text-[#2b1d14] hover:text-[#3a7d44] font-semibold mb-1 block"
                    >
                      info@foresthavenretreat.com
                    </a>
                    <p className="text-sm text-[#5c3d2e]">We'll respond within 24 hours</p>
                  </div>
                </div>
              </div>

              {/* Location */}
              <div>
                <div className="flex items-start gap-4">
                  <MapPin className="w-8 h-8 text-[#d4a545] flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg font-bold text-[#1a3c2a] mb-2">
                      Location
                    </h3>
                    <p className="text-[#2b1d14] font-semibold mb-1">
                      Ranchi, Jharkhand
                    </p>
                    <p className="text-sm text-[#5c3d2e]">Near Netarhat, Sal Forest Region</p>
                  </div>
                </div>
              </div>

              {/* Hours */}
              <div>
                <div className="flex items-start gap-4">
                  <Clock className="w-8 h-8 text-[#d4a545] flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg font-bold text-[#1a3c2a] mb-2">
                      Operating Hours
                    </h3>
                    <p className="text-[#2b1d14] text-sm">
                      Check-in: 2:00 PM
                      <br />
                      Check-out: 11:00 AM
                      <br />
                      Front Desk: 24/7
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-[#1a3c2a] mb-6">
                Send us a Message
              </h2>

              {submitted && (
                <div className="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
                  ✓ Thank you! We'll get back to you soon.
                </div>
              )}
              {error && (
                <div className="mb-6 p-4 bg-red-100 border border-red-300 text-red-700 rounded-lg">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-[#1a3c2a] mb-2">
                      Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border-2 border-[#d4a545] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3a7d44]"
                      placeholder="Your full name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#1a3c2a] mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border-2 border-[#d4a545] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3a7d44]"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#1a3c2a] mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-[#d4a545] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3a7d44]"
                    placeholder="+91"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#1a3c2a] mb-2">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 border-2 border-[#d4a545] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3a7d44] resize-none"
                    placeholder="Tell us how we can help..."
                  ></textarea>
                </div>

                <button type="submit" className="w-full btn-primary">
                  Send Message
                </button>
              </form>

              <div className="mt-8 pt-8 border-t border-gray-200">
                <h3 className="font-bold text-[#1a3c2a] mb-4">
                  Preferred Contact Method?
                </h3>
                <p className="text-[#5c3d2e] text-sm mb-4">
                  For fastest response:
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href="https://wa.me/918888888888"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 btn-secondary text-center"
                  >
                    WhatsApp
                  </a>
                  <a href="tel:+918888888888" className="flex-1 btn-outline">
                    Call Now
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Map Section */}
        <div className="bg-white rounded-xl overflow-hidden shadow-lg mb-12">
          <div className="h-96 bg-gradient-to-br from-[#1a3c2a] to-[#3a7d44] flex items-center justify-center text-white">
            <div className="text-center">
              <div className="text-6xl mb-4">🗺️</div>
              <p>Google Maps Integration Coming Soon</p>
              <p className="text-sm text-[#d4a545] mt-2">
                Interactive map showing our property location
              </p>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="bg-white rounded-xl p-12 shadow-lg">
          <h2 className="text-3xl font-bold text-[#1a3c2a] mb-8 text-center">
            Frequently Asked Questions
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-bold text-[#1a3c2a] mb-2">
                What's the best time to visit?
              </h3>
              <p className="text-[#5c3d2e]">
                October to March offers pleasant weather. Monsoon (June-September)
                brings lush greenery.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-[#1a3c2a] mb-2">
                Do you offer airport transfers?
              </h3>
              <p className="text-[#5c3d2e]">
                Yes, we arrange transfers from Ranchi Airport. Contact us for details.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-[#1a3c2a] mb-2">
                Are pets allowed?
              </h3>
              <p className="text-[#5c3d2e]">
                We accommodate select pets. Please inform us during booking.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-[#1a3c2a] mb-2">
                What's your cancellation policy?
              </h3>
              <p className="text-[#5c3d2e]">
                Free cancellation up to 48 hours before check-in. See our policy page
                for details.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
