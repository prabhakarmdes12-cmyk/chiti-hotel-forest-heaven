export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#f5ede3]">
      <div className="bg-gradient-to-r from-[#1a3c2a] to-[#3a7d44] text-white py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-3">Privacy Policy</h1>
          <p className="text-[#d4a545]">
            Last Updated: January 2024
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-xl p-8 shadow-lg prose prose-invert max-w-none">
          <h2 className="text-2xl font-bold text-[#1a3c2a] mt-8 mb-4">
            1. Introduction
          </h2>
          <p className="text-[#2b1d14] leading-relaxed mb-4">
            Forest Haven Retreat ("we," "us," "our") respects your privacy and is committed to
            protecting your personal data. This Privacy Policy explains our practices regarding
            the collection, use, and disclosure of your information.
          </p>

          <h2 className="text-2xl font-bold text-[#1a3c2a] mt-8 mb-4">
            2. Information We Collect
          </h2>
          <p className="text-[#2b1d14] leading-relaxed mb-4">
            We collect information you voluntarily provide, such as:
          </p>
          <ul className="list-disc list-inside text-[#2b1d14] space-y-2 mb-4">
            <li>Name, email, phone number</li>
            <li>Booking details and preferences</li>
            <li>Payment information</li>
            <li>Communication preferences</li>
            <li>Feedback and reviews</li>
          </ul>

          <h2 className="text-2xl font-bold text-[#1a3c2a] mt-8 mb-4">
            3. How We Use Your Information
          </h2>
          <p className="text-[#2b1d14] leading-relaxed mb-4">
            We use collected information to:
          </p>
          <ul className="list-disc list-inside text-[#2b1d14] space-y-2 mb-4">
            <li>Process your bookings and payments</li>
            <li>Send booking confirmations and updates</li>
            <li>Provide customer support</li>
            <li>Send marketing communications (with consent)</li>
            <li>Improve our services</li>
          </ul>

          <h2 className="text-2xl font-bold text-[#1a3c2a] mt-8 mb-4">
            4. Data Security
          </h2>
          <p className="text-[#2b1d14] leading-relaxed mb-4">
            We implement appropriate technical and organizational measures to protect your
            personal data against unauthorized access, alteration, disclosure, or destruction.
          </p>

          <h2 className="text-2xl font-bold text-[#1a3c2a] mt-8 mb-4">
            5. Your Rights
          </h2>
          <p className="text-[#2b1d14] leading-relaxed mb-4">
            You have the right to:
          </p>
          <ul className="list-disc list-inside text-[#2b1d14] space-y-2 mb-4">
            <li>Access your personal data</li>
            <li>Correct inaccurate information</li>
            <li>Request deletion of your data</li>
            <li>Opt-out of marketing communications</li>
            <li>Data portability</li>
          </ul>

          <h2 className="text-2xl font-bold text-[#1a3c2a] mt-8 mb-4">
            6. Contact Us
          </h2>
          <p className="text-[#2b1d14] leading-relaxed">
            For privacy-related inquiries, contact us at{" "}
            <a href="mailto:privacy@foresthavenretreat.com" className="text-[#3a7d44] font-semibold">
              privacy@foresthavenretreat.com
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
