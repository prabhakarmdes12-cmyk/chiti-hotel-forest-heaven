# Forest Haven Retreat - Hotel Website

A comprehensive luxury hotel website for Forest Haven Retreat, a premium eco-conscious hotel nestled in the Sal forests of Ranchi, Jharkhand, India.

## Project Overview

**Brand**: Forest Haven Retreat  
**Tagline**: "Where Nature Meets Comfort"  
**Location**: Ranchi, Jharkhand, India  
**Vibe**: Earthy, Warm, Premium, Eco-Conscious  
**Target Audience**: Couples, Families, Corporate Retreats, Nature Lovers

## Technology Stack

- **Framework**: Next.js 16.2.6 (App Router)
- **Database**: PostgreSQL with Drizzle ORM
- **Styling**: Tailwind CSS 4.1.17
- **UI Components**: Lucide React Icons
- **Language**: TypeScript
- **Package Manager**: npm

## Color Palette

- **Forest Green**: #1A3C2A (Primary accent)
- **Earth Brown**: #5C3D2E (Secondary accent)
- **Warm Cream**: #F5EDE3 (Background)
- **Canopy Gold**: #D4A545 (Highlights)
- **Deep Bark**: #2B1D14 (Text)
- **Misty White**: #FCF9F5 (Cards)
- **Forest Shadow**: #0D1F16 (Hero overlay)
- **Leaf Green**: #3A7D44 (Buttons)

## Features Implemented

### 🏠 Home Page
- Hero section with gradient overlay and CTA buttons
- Quick booking widget with date/guest selection
- Featured rooms carousel with ratings and pricing
- Unforgettable experiences section
- Guest testimonials
- Special offers showcase
- WhatsApp floating button for 24/7 chat

### 🛏️ Rooms & Suites
- Complete rooms listing page with filtering
- Filter by room type, price range, and guest capacity
- 5 room types: Deluxe, Garden View, Forest View, Suite, Dormitory
- Individual room detail pages with:
  - 360° gallery representation
  - Full amenities list
  - Availability calendar
  - Seasonal pricing support
  - Booking sidebar with price calculation
  - Contact information

### 🎯 Experiences
- 6 curated experiences:
  - Jungle Safari
  - Village Walk
  - Bonfire Night
  - Yoga Retreat
  - Bird Watching
  - Cooking Class
- Experience detail pages with:
  - Full description and highlights
  - What to expect section
  - What's included
  - What to bring
  - Booking interface
  - Best time to visit

### 🍽️ Dining
- The Canopy Restaurant (Multi-cuisine)
- The Forest Bar (Craft cocktails & lounge)
- Sample menu display
- Special dining services:
  - Private dining
  - In-room dining (24/7)
- Reservation system

### 🎉 Events & Celebrations
- Event types:
  - Weddings
  - Corporate Retreats
  - Birthday Parties
  - Photo Shoots
- Why choose us section
- Event enquiry form with date/guest selection

### 📸 Gallery
- Photo categories:
  - Rooms
  - Nature
  - Dining
  - Events
- Video gallery section
- Media kit request feature

### 📖 Blog
- Featured blog article
- Blog grid with categories
- Newsletter subscription form
- Articles on:
  - Travel guides
  - Sustainability
  - Local cuisine
  - Wildlife

### ℹ️ About Us
- Company story
- Mission & vision
- Core values (Sustainability, Authenticity, Excellence, Community)
- Leadership team profiles
- Achievements statistics
- Sustainability initiatives
- Awards & recognition

### 📞 Contact
- Contact form with validation
- Multiple contact methods:
  - Phone
  - WhatsApp
  - Email
  - Physical location
  - Operating hours
- FAQ section
- Google Maps integration placeholder

### 📋 Policies
- Privacy Policy
- Terms & Conditions
- Cancellation Policy with:
  - Standard cancellation terms
  - Peak season special rates
  - Group booking policies
  - Modification procedures

## Database Schema

### Tables
1. **rooms** - Room inventory and details
2. **seasonal_pricing** - Dynamic pricing based on seasons
3. **bookings** - Guest reservations
4. **blocked_dates** - Room availability management
5. **experiences** - Activity offerings
6. **reviews** - Guest testimonials
7. **blog_posts** - Blog content
8. **newsletter_subscribers** - Newsletter subscriptions
9. **enquiries** - Event and general inquiries

## Navigation Structure

```
foresthavenretreat.com
├── / (Home)
├── /rooms (Rooms listing & filtering)
│   └── /rooms/[slug] (Individual room details)
├── /experiences (Experiences listing)
│   └── /experiences/[slug] (Experience details)
├── /dining (Restaurant & menu info)
├── /events (Event packages & form)
├── /gallery (Photo & video gallery)
├── /about (Our story & team)
├── /blog (Blog articles)
├── /contact (Contact form & info)
├── /privacy (Privacy Policy)
├── /terms (Terms & Conditions)
├── /cancellation (Cancellation Policy)
└── /api/health (Health check)
```

## Key Components

- **Navigation.tsx** - Responsive header with mobile menu
- **Footer.tsx** - Rich footer with links and contact
- **WhatsAppButton.tsx** - Floating WhatsApp chat button
- **Hero.tsx** - Hero section with CTA
- **QuickBook.tsx** - Booking search widget
- **FeaturedRooms.tsx** - Room showcase carousel
- **FeaturedExperiences.tsx** - Experience cards
- **Testimonials.tsx** - Guest reviews

## Responsive Design

- Mobile-first approach using Tailwind CSS
- Responsive grid layouts (1-4 columns)
- Touch-friendly navigation
- Optimized forms for all devices
- Hamburger menu for mobile

## Performance Features

- Server-side rendering for SEO
- Static pre-rendering for performance
- Optimized images and emojis
- Minimal external dependencies
- CSS-in-JS styling with Tailwind

## Accessibility Features

- Semantic HTML structure
- ARIA labels and descriptions
- Keyboard navigation support
- Color contrast compliance
- Alt text for images (emoji)

## Future Enhancement Opportunities

1. **Real Estate Integration**
   - Connect to property management system
   - Real-time availability sync
   - Actual room images/360° tours

2. **Payment Integration**
   - Stripe/Razorpay integration
   - Multiple payment options
   - Invoice generation

3. **User Accounts**
   - Guest portal with booking history
   - Wishlist functionality
   - Review system integration

4. **Email Automation**
   - Booking confirmations
   - Check-in reminders
   - Newsletter campaigns

5. **Analytics**
   - Google Analytics integration
   - Conversion tracking
   - User behavior analysis

6. **Admin Dashboard**
   - Reservation management
   - Room inventory control
   - Pricing management
   - Content management

## Getting Started

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
# Open http://localhost:3000
```

### Build for Production
```bash
npm run build
npm start
```

### Type Checking
```bash
npm run typecheck
```

## Environment Variables

Required `.env` file:
```
DATABASE_URL=postgresql://user:password@localhost:5432/foresthaven
```

## File Structure

```
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx (Home)
│   ├── globals.css
│   ├── api/
│   │   └── health/route.ts
│   ├── rooms/
│   │   ├── page.tsx
│   │   └── [slug]/page.tsx
│   ├── experiences/
│   │   ├── page.tsx
│   │   └── [slug]/page.tsx
│   ├── dining/page.tsx
│   ├── events/page.tsx
│   ├── gallery/page.tsx
│   ├── about/page.tsx
│   ├── blog/page.tsx
│   ├── contact/page.tsx
│   ├── privacy/page.tsx
│   ├── terms/page.tsx
│   └── cancellation/page.tsx
├── components/
│   ├── Navigation.tsx
│   ├── Footer.tsx
│   ├── WhatsAppButton.tsx
│   ├── Hero.tsx
│   ├── QuickBook.tsx
│   ├── FeaturedRooms.tsx
│   ├── FeaturedExperiences.tsx
│   └── Testimonials.tsx
└── db/
    ├── index.ts
    └── schema.ts
```

## Deployment

The application is configured to run on the platform's production environment with:
- Next.js production build
- PostgreSQL database connection
- Environment variable management
- Health check endpoint at `/api/health`

## Contact & Support

**Phone**: +91 8888 888 888  
**WhatsApp**: +91 8888 888 888  
**Email**: info@foresthavenretreat.com  
**Location**: Ranchi, Jharkhand, India

---

Built with ❤️ for Forest Haven Retreat using Next.js, Tailwind CSS, and Drizzle ORM.
