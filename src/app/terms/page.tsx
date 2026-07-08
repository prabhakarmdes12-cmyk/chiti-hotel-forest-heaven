export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#f5ede3]">
      <div className="bg-gradient-to-r from-[#1a3c2a] to-[#3a7d44] text-white py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-3">Terms & Conditions</h1>
          <p className="text-[#d4a545]">
            Last Updated: January 2024
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-xl p-8 shadow-lg max-w-none">
          <h2 className="text-2xl font-bold text-[#1a3c2a] mt-8 mb-4">
            1. Acceptance of Terms
          </h2>
          <p className="text-[#2b1d14] leading-relaxed mb-4">
            By accessing and using Forest Haven Retreat's website and services, you agree to be
            bound by these Terms and Conditions. If you do not agree, please do not use our
            services.
          </p>

          <h2 className="text-2xl font-bold text-[#1a3c2a] mt-8 mb-4">
            2. Booking and Reservations
          </h2>
          <p className="text-[#2b1d14] leading-relaxed mb-4">
            All bookings made through our website are subject to availability and confirmation.
            We reserve the right to refuse or cancel any booking.
          </p>

          <h2 className="text-2xl font-bold text-[#1a3c2a] mt-8 mb-4">
            3. Payment Terms
          </h2>
          <p className="text-[#2b1d14] leading-relaxed mb-4">
            Payment must be made in full at the time of booking unless otherwise arranged. We
            accept all major credit cards and digital payment methods.
          </p>

          <h2 className="text-2xl font-bold text-[#1a3c2a] mt-8 mb-4">
            4. Guest Conduct
          </h2>
          <p className="text-[#2b1d14] leading-relaxed mb-4">
            Guests are expected to conduct themselves respectfully. We reserve the right to ask
            guests to leave for inappropriate behavior.
          </p>

          <h2 className="text-2xl font-bold text-[#1a3c2a] mt-8 mb-4">
            5. Liability
          </h2>
          <p className="text-[#2b1d14] leading-relaxed mb-4">
            Forest Haven Retreat is not responsible for loss, damage, or theft of personal
            belongings. Please use the safe deposit box provided at reception.
          </p>

          <h2 className="text-2xl font-bold text-[#1a3c2a] mt-8 mb-4">
            6. Health and Safety
          </h2>
          <p className="text-[#2b1d14] leading-relaxed mb-4">
            Guests participate in activities at their own risk. We recommend appropriate safety
            measures and insurance coverage.
          </p>

          <h2 className="text-2xl font-bold text-[#1a3c2a] mt-8 mb-4">
            7. Modifications
          </h2>
          <p className="text-[#2b1d14] leading-relaxed mb-4">
            We reserve the right to modify these terms at any time. Continued use constitutes
            acceptance of changes.
          </p>

          <h2 className="text-2xl font-bold text-[#1a3c2a] mt-8 mb-4">
            8. Contact
          </h2>
          <p className="text-[#2b1d14] leading-relaxed">
            For questions regarding these terms, please contact{" "}
            <a href="mailto:legal@foresthavenretreat.com" className="text-[#3a7d44] font-semibold">
              legal@foresthavenretreat.com
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
