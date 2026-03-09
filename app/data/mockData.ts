import { Destination, TourPackage } from "../types";

export const destinations: Destination[] = [
  {
    id: 1,
    name: "Bali, Indonesia",
    description:
      "Experience tropical paradise with stunning beaches, rich culture, and lush landscapes.",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800",
  },
  {
    id: 2,
    name: "Swiss Alps",
    description:
      "Majestic mountains, crystal-clear lakes, and charming villages await you.",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
  },
  {
    id: 3,
    name: "Santorini, Greece",
    description:
      "White-washed buildings, blue domes, and breathtaking sunsets over the Aegean Sea.",
    image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800",
  },
  {
    id: 4,
    name: "Kyoto, Japan",
    description:
      "Ancient temples, traditional gardens, and cherry blossoms in spring.",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800",
  },
];

export const tourPackages: TourPackage[] = [
  {
    id: 1,
    name: "Bali Adventure Package",
    duration: "7 Days / 6 Nights",
    price: 1299,
    description:
      "Explore the best of Bali with guided tours, beach resorts, and cultural experiences.",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800",
    highlights: [
      "Visit Uluwatu Temple",
      "Rice terrace trekking",
      "Snorkeling at Blue Lagoon",
      "Traditional cooking class",
    ],
    gallery: [
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800",
      "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=800",
      "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?w=800",
    ],
  },
  {
    id: 2,
    name: "Swiss Alps Explorer",
    duration: "10 Days / 9 Nights",
    price: 2499,
    description:
      "Experience the magic of the Swiss Alps with mountain railways and scenic hikes.",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
    highlights: [
      "Jungfraujoch - Top of Europe",
      "Scenic train rides",
      "Lake Geneva cruise",
      "Swiss chocolate tasting",
    ],
    gallery: [
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800",
    ],
  },
  {
    id: 3,
    name: "Greek Island Hopper",
    duration: "8 Days / 7 Nights",
    price: 1899,
    description:
      "Island-hop through the Greek paradise of Santorini and Mykonos.",
    image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800",
    highlights: [
      "Santorini sunset views",
      "Mykonos beach parties",
      "Ancient ruins tour",
      "Fresh seafood dining",
    ],
    gallery: [
      "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800",
      "https://images.unsplash.com/photo-1580074285335-0ac2e3f7eb28?w=800",
      "https://images.unsplash.com/photo-1601581875309-fafbf2d3ed3a?w=800",
    ],
  },
  {
    id: 4,
    name: "Japan Cultural Tour",
    duration: "12 Days / 11 Nights",
    price: 3299,
    description: "Immerse yourself in Japanese culture from Tokyo to Kyoto.",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800",
    highlights: [
      "Tokyo city tour",
      "Traditional tea ceremony",
      "Visit ancient temples",
      "Bullet train experience",
    ],
    gallery: [
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800",
      "https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?w=800",
      "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=800",
    ],
  },
];

export const testimonials = [
  {
    id: 1,
    name: "John Smith",
    location: "United States",
    comment:
      "Amazing experience! The Bali tour was perfectly organized. Will definitely book again.",
    rating: 5,
    image: "https://randomuser.me/api/portraits/men/1.jpg",
  },
  {
    id: 2,
    name: "Sarah Johnson",
    location: "United Kingdom",
    comment:
      "Swiss Alps tour exceeded my expectations. The views were breathtaking!",
    rating: 5,
    image: "https://randomuser.me/api/portraits/women/2.jpg",
  },
  {
    id: 3,
    name: "Michael Chen",
    location: "Singapore",
    comment:
      "Great customer service and wonderful itineraries. Highly recommended!",
    rating: 4,
    image: "https://randomuser.me/api/portraits/men/3.jpg",
  },
];
