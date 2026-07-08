import { Star } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Anderson",
      title: "CEO, Tech Startup",
      rating: 5,
      text: "Forest Haven is the perfect escape for corporate retreats. The ambiance, hospitality, and activities are exceptional. Highly recommended!",
      avatar: "👩‍💼",
    },
    {
      id: 2,
      name: "Rahul Sharma",
      title: "Travel Blogger",
      rating: 5,
      text: "This is truly a hidden gem in Jharkhand. The rooms are pristine, the staff is incredibly warm, and the nature experiences are unforgettable.",
      avatar: "👨‍🌾",
    },
    {
      id: 3,
      name: "Priya & Vikram",
      title: "Honeymoon Couple",
      rating: 5,
      text: "Our honeymoon was magical here. The sunset views, private dinners, and the serene environment made it absolutely perfect. We're already planning our next visit!",
      avatar: "👰",
    },
    {
      id: 4,
      name: "Michael Chen",
      title: "Family Travel Enthusiast",
      rating: 5,
      text: "Kids loved the activities, adults loved the relaxation. Great value for money with top-notch facilities. Will definitely come back with extended family.",
      avatar: "👨‍👩‍👧‍👦",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="section-title">Guest Testimonials</h2>
          <p className="section-subtitle">What our guests are saying</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-[#f5ede3] rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-[#d4a545] text-[#d4a545]"
                  />
                ))}
              </div>

              {/* Quote */}
              <p className="text-[#2b1d14] mb-6 leading-relaxed italic">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="text-4xl">{testimonial.avatar}</div>
                <div>
                  <p className="font-bold text-[#1a3c2a]">{testimonial.name}</p>
                  <p className="text-sm text-[#5c3d2e]">{testimonial.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
