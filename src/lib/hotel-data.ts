export type HotelRoom = {
  id: string;
  name: string;
  slug: string;
  type: "SUITE" | "DELUXE" | "GARDEN_VIEW" | "FOREST_VIEW" | "DORMITORY";
  label: string;
  pricePerNight: number;
  capacity: number;
  bedType: string;
  image: string;
  description: string;
  fullDescription: string;
  amenities: string[];
  rating: number;
  reviews: number;
  stock: number;
};

export const hotelRooms: HotelRoom[] = [
  {
    id: "forest-view-suite",
    name: "Forest View Suite",
    slug: "forest-view-suite",
    type: "SUITE",
    label: "Suite",
    pricePerNight: 8500,
    capacity: 4,
    bedType: "King Bed",
    image: "🌲",
    description: "Spacious suite with panoramic forest views and private balcony",
    fullDescription:
      "A generous forest-facing suite with a king bedroom, lounge area, private balcony, and elevated views across the Sal canopy.",
    amenities: ["King Bed", "WiFi", "AC", "Balcony", "Ensuite Bath", "Mini Bar"],
    rating: 4.8,
    reviews: 45,
    stock: 3,
  },
  {
    id: "deluxe-room",
    name: "Deluxe Room",
    slug: "deluxe-room",
    type: "DELUXE",
    label: "Deluxe",
    pricePerNight: 5000,
    capacity: 2,
    bedType: "Queen Bed",
    image: "🛏️",
    description: "Luxury room with premium furnishings and forest atmosphere",
    fullDescription:
      "A quiet, well-appointed room for couples and solo travellers, with premium bedding, warm finishes, and garden-facing calm.",
    amenities: ["Queen Bed", "WiFi", "AC", "Garden View", "Bath", "Smart TV"],
    rating: 4.7,
    reviews: 128,
    stock: 8,
  },
  {
    id: "garden-view-cottage",
    name: "Garden View Cottage",
    slug: "garden-view-cottage",
    type: "GARDEN_VIEW",
    label: "Garden View",
    pricePerNight: 6500,
    capacity: 3,
    bedType: "Double Bed",
    image: "🌺",
    description: "Charming cottage surrounded by lush gardens and nature trails",
    fullDescription:
      "A private cottage beside the organic gardens, ideal for small families and longer stays with direct access to walking trails.",
    amenities: ["Double Bed", "WiFi", "AC", "Garden Access", "Patio", "Kitchenette"],
    rating: 4.9,
    reviews: 67,
    stock: 5,
  },
  {
    id: "forest-view-room",
    name: "Forest View Room",
    slug: "forest-view-room",
    type: "FOREST_VIEW",
    label: "Forest View",
    pricePerNight: 7000,
    capacity: 2,
    bedType: "Queen Bed",
    image: "🌳",
    description: "Premium room overlooking the pristine forest landscape",
    fullDescription:
      "A premium room with a private balcony and uninterrupted forest views, built for guests who want nature as the main event.",
    amenities: ["Queen Bed", "WiFi", "AC", "Forest View", "Balcony", "Ensuite Bath"],
    rating: 4.8,
    reviews: 92,
    stock: 6,
  },
  {
    id: "dormitory-bed",
    name: "Dormitory Bed",
    slug: "dormitory-bed",
    type: "DORMITORY",
    label: "Dormitory",
    pricePerNight: 2000,
    capacity: 1,
    bedType: "Single Bunk Bed",
    image: "🏠",
    description: "Budget-friendly shared accommodation for solo travelers",
    fullDescription:
      "A clean shared stay with personal lockers, reading lights, and a social common area for backpackers and solo travellers.",
    amenities: ["Single Bed", "WiFi", "AC", "Shared Bath", "Lockers", "Common Area"],
    rating: 4.5,
    reviews: 156,
    stock: 12,
  },
];

export function getHotelRoom(slugOrId: string) {
  return hotelRooms.find((room) => room.slug === slugOrId || room.id === slugOrId);
}

export function countNights(checkIn: string, checkOut: string) {
  const ci = new Date(checkIn);
  const co = new Date(checkOut);
  return Math.max(1, Math.ceil((co.getTime() - ci.getTime()) / 86_400_000));
}
