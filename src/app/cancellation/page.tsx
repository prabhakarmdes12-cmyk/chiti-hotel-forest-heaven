export default function CancellationPage() {
  return (
    <div className="min-h-screen bg-[#f5ede3]">
      <div className="bg-gradient-to-r from-[#1a3c2a] to-[#3a7d44] text-white py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-3">Cancellation Policy</h1>
          <p className="text-[#d4a545]">
            Flexible cancellation for your peace of mind
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-xl p-8 shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-[#1a3c2a] mb-6">
            Standard Cancellation Policy
          </h2>

          <div className="space-y-6">
            <div className="border-l-4 border-[#d4a545] pl-6">
              <h3 className="text-lg font-bold text-[#1a3c2a] mb-2">
                48 Hours or More Before Check-in
              </h3>
              <p className="text-[#2b1d14] mb-2">
                <span className="font-semibold">100% Refund</span>
              </p>
              <p className="text-[#5c3d2e] text-sm">
                Full refund of booking amount minus any applicable fees
              </p>
            </div>

            <div className="border-l-4 border-[#d4a545] pl-6">
              <h3 className="text-lg font-bold text-[#1a3c2a] mb-2">
                24-48 Hours Before Check-in
              </h3>
              <p className="text-[#2b1d14] mb-2">
                <span className="font-semibold">50% Refund</span>
              </p>
              <p className="text-[#5c3d2e] text-sm">
                50% of booking amount will be refunded
              </p>
            </div>

            <div className="border-l-4 border-[#d4a545] pl-6">
              <h3 className="text-lg font-bold text-[#1a3c2a] mb-2">
                Less Than 24 Hours Before Check-in
              </h3>
              <p className="text-[#2b1d14] mb-2">
                <span className="font-semibold">No Refund</span>
              </p>
              <p className="text-[#5c3d2e] text-sm">
                Full amount is non-refundable
              </p>
            </div>

            <div className="border-l-4 border-[#d4a545] pl-6">
              <h3 className="text-lg font-bold text-[#1a3c2a] mb-2">
                No-Show
              </h3>
              <p className="text-[#2b1d14] mb-2">
                <span className="font-semibold">Full Charge</span>
              </p>
              <p className="text-[#5c3d2e] text-sm">
                Full booking amount will be charged
              </p>
            </div>
          </div>
        </div>

        {/* Special Conditions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-xl p-8 shadow-lg">
            <h3 className="text-xl font-bold text-[#1a3c2a] mb-4">
              Peak Season Booking
            </h3>
            <p className="text-[#2b1d14] mb-4">
              Bookings made during peak season (December-January) have stricter
              cancellation terms:
            </p>
            <ul className="space-y-2 text-[#2b1d14]">
              <li>• 7+ days: 100% refund</li>
              <li>• 4-7 days: 50% refund</li>
              <li>• Less than 4 days: No refund</li>
            </ul>
          </div>

          <div className="bg-white rounded-xl p-8 shadow-lg">
            <h3 className="text-xl font-bold text-[#1a3c2a] mb-4">
              Group Bookings
            </h3>
            <p className="text-[#2b1d14] mb-4">
              Group bookings (10+ rooms) are subject to special cancellation
              terms. Please contact our team for specific details.
            </p>
            <div className="bg-[#f5ede3] rounded-lg p-4">
              <p className="text-sm text-[#1a3c2a] font-semibold">
                Email: groups@foresthavenretreat.com
              </p>
            </div>
          </div>
        </div>

        {/* Important Notes */}
        <div className="bg-[#d4a545]/20 border-2 border-[#d4a545] rounded-xl p-8 mb-8">
          <h3 className="text-lg font-bold text-[#1a3c2a] mb-4">
            Important Notes
          </h3>
          <ul className="space-y-3 text-[#2b1d14]">
            <li>
              ✓ Cancellations must be communicated via email to{" "}
              <a
                href="mailto:bookings@foresthavenretreat.com"
                className="text-[#3a7d44] font-semibold"
              >
                bookings@foresthavenretreat.com
              </a>
            </li>
            <li>
              ✓ Refunds are processed within 7-10 business days after cancellation
              approval
            </li>
            <li>✓ Processing fees may apply to refunds</li>
            <li>✓ Check-in time is 2:00 PM and check-out is 11:00 AM</li>
            <li>✓ Late cancellations may result in no refund</li>
          </ul>
        </div>

        {/* Modifications */}
        <div className="bg-white rounded-xl p-8 shadow-lg">
          <h3 className="text-xl font-bold text-[#1a3c2a] mb-4">
            Booking Modifications
          </h3>
          <p className="text-[#2b1d14] mb-4">
            You can modify your booking without penalty up to 48 hours before check-in,
            subject to availability. Modifications must be requested via:
          </p>
          <div className="space-y-2 text-[#2b1d14]">
            <p>
              📧 Email:{" "}
              <a
                href="mailto:bookings@foresthavenretreat.com"
                className="text-[#3a7d44] font-semibold"
              >
                bookings@foresthavenretreat.com
              </a>
            </p>
            <p>
              📞 Phone:{" "}
              <a href="tel:+918888888888" className="text-[#3a7d44] font-semibold">
                +91 8888 888 888
              </a>
            </p>
            <p>
              💬 WhatsApp:{" "}
              <a
                href="https://wa.me/918888888888"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#3a7d44] font-semibold"
              >
                +91 8888 888 888
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
