import Link from "next/link";
import { Calendar, User, ArrowRight } from "lucide-react";

export default function BlogPage() {
  const posts = [
    {
      id: 1,
      title: "10 Reasons to Visit Jharkhand in 2024",
      slug: "10-reasons-visit-jharkhand",
      excerpt:
        "Discover why Jharkhand is emerging as India's most exciting travel destination.",
      author: "Rajesh Kumar",
      date: "2024-01-15",
      image: "🌲",
      category: "Travel Guide",
    },
    {
      id: 2,
      title: "How We're Protecting the Forest: Our Sustainability Story",
      slug: "our-sustainability-story",
      excerpt:
        "Learn about our initiatives to preserve the pristine Sal forests of Jharkhand.",
      author: "Priya Sharma",
      date: "2024-01-10",
      image: "♻️",
      category: "Sustainability",
    },
    {
      id: 3,
      title: "A Complete Weekend Guide to Forest Haven",
      slug: "weekend-guide",
      excerpt:
        "Make the most of your forest retreat with our comprehensive weekend itinerary.",
      author: "Neha Singh",
      date: "2024-01-05",
      image: "📋",
      category: "Travel Tips",
    },
    {
      id: 4,
      title: "Traditional Jharkhand Recipes You Must Try",
      slug: "jharkhand-recipes",
      excerpt:
        "Explore authentic recipes from our kitchens and learn to cook local specialties.",
      author: "Amit Patel",
      date: "2023-12-28",
      image: "🍲",
      category: "Culinary",
    },
    {
      id: 5,
      title: "Best Time to Visit Forest Haven Retreat",
      slug: "best-time-to-visit",
      excerpt:
        "Seasonal guide to help you plan the perfect time for your visit.",
      author: "Rajesh Kumar",
      date: "2023-12-20",
      image: "📅",
      category: "Travel Guide",
    },
    {
      id: 6,
      title: "Wildlife of the Sal Forest: A Naturalist's Guide",
      slug: "sal-forest-wildlife",
      excerpt:
        "Discover the fascinating creatures that inhabit our forest home.",
      author: "Neha Singh",
      date: "2023-12-15",
      image: "🦁",
      category: "Nature",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f5ede3]">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#1a3c2a] to-[#3a7d44] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-3">Blog</h1>
          <p className="text-[#d4a545] text-lg">
            Stories, tips, and insights from Forest Haven
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Featured Post */}
        <div className="mb-16 bg-white rounded-xl overflow-hidden shadow-lg">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="h-64 md:h-auto bg-gradient-to-br from-[#d4a545] to-[#1a3c2a] flex items-center justify-center order-2 md:order-1">
              <div className="text-9xl">{posts[0].image}</div>
            </div>

            <div className="p-8 order-1 md:order-2">
              <span className="inline-block bg-[#d4a545] text-[#1a3c2a] px-3 py-1 rounded-full text-sm font-semibold mb-4">
                Featured
              </span>

              <h2 className="text-3xl font-bold text-[#1a3c2a] mb-3">
                {posts[0].title}
              </h2>

              <p className="text-[#2b1d14] mb-6 leading-relaxed">
                {posts[0].excerpt}
              </p>

              <div className="flex items-center gap-4 text-sm text-[#5c3d2e] mb-6">
                <div className="flex items-center gap-1">
                  <User className="w-4 h-4" />
                  <span>{posts[0].author}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  <span>
                    {new Date(posts[0].date).toLocaleDateString("en-IN", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </span>
                </div>
              </div>

              <Link href={`/blog/${posts[0].slug}`} className="btn-primary inline-flex items-center gap-2">
                Read More <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Blog Grid */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-[#1a3c2a] mb-8">Latest Articles</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.slice(1).map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
              >
                {/* Image */}
                <div className="h-48 bg-gradient-to-br from-[#d4a545] to-[#1a3c2a] flex items-center justify-center">
                  <div className="text-7xl">{post.image}</div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs bg-[#f5ede3] text-[#1a3c2a] px-2 py-1 rounded">
                      {post.category}
                    </span>
                    <span className="text-xs text-[#5c3d2e]">
                      {new Date(post.date).toLocaleDateString("en-IN", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#1a3c2a] mb-3 line-clamp-2">
                    {post.title}
                  </h3>

                  <p className="text-[#5c3d2e] text-sm mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[#2b1d14]">
                      By {post.author}
                    </span>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="text-[#3a7d44] font-semibold hover:text-[#1a3c2a] transition-colors"
                    >
                      Read →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Newsletter */}
        <section className="bg-gradient-to-r from-[#1a3c2a] to-[#3a7d44] rounded-xl p-12 text-white">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-3">Stay Updated</h2>
            <p className="text-[#d4a545] mb-8">
              Subscribe to our newsletter for travel tips, special offers, and
              forest conservation updates.
            </p>

            <form className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg text-[#1a3c2a] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#d4a545]"
              />
              <button type="submit" className="btn-secondary">
                Subscribe
              </button>
            </form>

            <p className="text-sm text-gray-300 mt-4">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
