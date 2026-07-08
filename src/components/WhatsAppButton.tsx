"use client";

import Link from "next/link";

export default function WhatsAppButton() {
  const phoneNumber = "918888888888";
  const message = "Hello, I'm interested in booking at Forest Haven Retreat!";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <Link
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-lg transition-all duration-300 hover:scale-110 flex items-center justify-center"
      aria-label="Chat on WhatsApp"
    >
      <span className="text-2xl">💬</span>
    </Link>
  );
}
