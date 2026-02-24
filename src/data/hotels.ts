export interface Room {
  id: string;
  name: string;
  price: number;
  capacity: number;
  beds: string;
  size: string;
  amenities: string[];
}

export interface Hotel {
  id: string;
  img: string;
  name: string;
  location: string;
  state: string;        // ← for destination filtering
  country: string;
  rating: number;
  reviews: number;
  price: number;
  tag: string;
  description: string;
  amenities: string[];
  rooms: Room[];
}

// ── Unique Indian destination images ──────────────────────────────────────
const IMG_KERALA = "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&q=80";
const IMG_UDAIPUR = "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800&q=80";
const IMG_GOA = "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&q=80";
const IMG_JAISAL = "https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?w=800&q=80";
const IMG_MANALI = "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800&q=80";
const IMG_MYSORE = "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=800&q=80";
const IMG_ANDAMAN = "https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?w=800&q=80";
const IMG_SHIMLA = "https://images.unsplash.com/photo-1626714438963-fc2e0f04f1fa?w=800&q=80";
const IMG_MUNNAR = "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=800&q=80";
const IMG_RISHIK = "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800&q=80";
const IMG_COORG = "https://images.unsplash.com/photo-1484291470158-b8f8d608850d?w=800&q=80";
const IMG_KUTCH = "https://images.unsplash.com/photo-1598970605070-a38a6ccd3a2d?w=800&q=80";

export const hotels: Hotel[] = [
  {
    id: "kerala-backwater-houseboat",
    img: IMG_KERALA,
    name: "Kerala Backwater Houseboat",
    location: "Alleppey",
    state: "Kerala",
    country: "India",
    rating: 4.9,
    reviews: 542,
    price: 12500,
    tag: "Popular",
    description:
      "Drift through emerald lagoons and tranquil canals on a traditional Kerala kettuvallam. Savour authentic Kerala cuisine, watch fishermen cast nets at sunrise, and unwind in serene backwater bliss.",
    amenities: ["Private Sun Deck", "AC Cabins", "Kerala Cuisine", "Sunset Cruise", "Fishing Experience", "Ayurvedic Massage", "Free WiFi"],
    rooms: [
      { id: "r1", name: "Classic Houseboat Suite", price: 12500, capacity: 2, beds: "1 King", size: "30 m²", amenities: ["Canal View", "AC", "En-suite Bath"] },
      { id: "r2", name: "Premium Deluxe Houseboat", price: 18000, capacity: 4, beds: "2 Queen", size: "55 m²", amenities: ["Upper Deck Jacuzzi", "Butler", "Private Dining"] },
    ],
  },
  {
    id: "udaipur-lake-palace",
    img: IMG_UDAIPUR,
    name: "Udaipur Lake Palace Resort",
    location: "Udaipur",
    state: "Rajasthan",
    country: "India",
    rating: 4.9,
    reviews: 389,
    price: 22000,
    tag: "Iconic",
    description:
      "Rising like a marble mirage from the shimmering waters of Lake Pichola, this legendary palace hotel blends royal Rajput grandeur with contemporary luxury and breathtaking lake views.",
    amenities: ["Lake View", "Boat Transfer", "Royal Spa", "Fine Dining", "Infinity Pool", "Heritage Walks", "Free WiFi", "Butler Service"],
    rooms: [
      { id: "r1", name: "Lake View Deluxe Room", price: 22000, capacity: 2, beds: "1 King", size: "50 m²", amenities: ["Lake Pichola View", "Marble Bath", "Mini Bar"] },
      { id: "r2", name: "Royal Suite", price: 45000, capacity: 4, beds: "2 King", size: "120 m²", amenities: ["Private Terrace", "Butler", "Jacuzzi", "Champagne"] },
    ],
  },
  {
    id: "goa-beach-villa",
    img: IMG_GOA,
    name: "Goa Sunset Beach Villa",
    location: "Candolim",
    state: "Goa",
    country: "India",
    rating: 4.7,
    reviews: 621,
    price: 9500,
    tag: "Beach Escape",
    description:
      "Nestled steps from Candolim's golden shores, this bespoke villa combines Goan-Portuguese charm with contemporary luxury. Wake to crashing waves, laze by the infinity pool, and party at sunset.",
    amenities: ["Private Pool", "Beach Access", "Seafood Restaurant", "Water Sports", "Free WiFi", "Bar", "Airport Transfer"],
    rooms: [
      { id: "r1", name: "Garden Pool Room", price: 9500, capacity: 2, beds: "1 King", size: "45 m²", amenities: ["Pool Access", "Garden View", "Balcony"] },
      { id: "r2", name: "Beachfront Villa", price: 18500, capacity: 6, beds: "3 King", size: "200 m²", amenities: ["Direct Beach", "Private Pool", "Full Kitchen", "Butler"] },
    ],
  },
  {
    id: "jaisalmer-desert-camp",
    img: IMG_JAISAL,
    name: "Jaisalmer Desert Luxury Camp",
    location: "Sam Sand Dunes",
    state: "Rajasthan",
    country: "India",
    rating: 4.8,
    reviews: 274,
    price: 8000,
    tag: "Exclusive",
    description:
      "Beneath a canopy of a billion stars in the Thar Desert, this luxury tented camp offers royal Rajasthani hospitality. Camel safaris, folk music by the bonfire, and golden dune sunsets await.",
    amenities: ["Camel Safari", "Bonfire Evenings", "Folk Music", "Desert Jeep Tour", "Rajasthani Cuisine", "Star Gazing", "Free WiFi"],
    rooms: [
      { id: "r1", name: "Swiss Luxury Tent", price: 8000, capacity: 2, beds: "1 King", size: "40 m²", amenities: ["Desert View", "AC", "En-suite Shower"] },
      { id: "r2", name: "Royal Maharaja Tent", price: 15000, capacity: 4, beds: "2 King", size: "75 m²", amenities: ["Private Sit-out", "Butler", "Jacuzzi", "Dune View"] },
    ],
  },
  {
    id: "manali-mountain-retreat",
    img: IMG_MANALI,
    name: "Manali Snow Peak Retreat",
    location: "Manali",
    state: "Himachal Pradesh",
    country: "India",
    rating: 4.7,
    reviews: 318,
    price: 7500,
    tag: "Adventure",
    description:
      "Perched above the Beas River Valley with panoramic views of the Kullu snow peaks, this luxury mountain retreat is the perfect base for skiing, trekking, and Himalayan wilderness escapes.",
    amenities: ["Mountain View", "Ski Access", "Bonfire", "Free WiFi", "Restaurant", "River Rafting", "Airport Pickup"],
    rooms: [
      { id: "r1", name: "Himalayan View Room", price: 7500, capacity: 2, beds: "1 Queen", size: "35 m²", amenities: ["Snow Peak View", "Heating", "Balcony"] },
      { id: "r2", name: "Peak Suite", price: 14000, capacity: 4, beds: "2 King", size: "80 m²", amenities: ["Panoramic View", "Fireplace", "Private Deck", "Jacuzzi"] },
    ],
  },
  {
    id: "mysore-heritage-palace",
    img: IMG_MYSORE,
    name: "Mysore Heritage Palace Hotel",
    location: "Mysuru",
    state: "Karnataka",
    country: "India",
    rating: 4.8,
    reviews: 201,
    price: 11000,
    tag: "Heritage",
    description:
      "Stay within a meticulously restored Indo-Saracenic palace in the city of palaces. Royal art collections, manicured Mughal gardens, and candlelit fine dining transport you to a regal era.",
    amenities: ["Heritage Tours", "Royal Gardens", "Ayurveda Spa", "Fine Dining", "Free WiFi", "Yoga Sessions", "Cultural Evenings"],
    rooms: [
      { id: "r1", name: "Palace Heritage Room", price: 11000, capacity: 2, beds: "1 King", size: "50 m²", amenities: ["Garden View", "Teak Furniture", "Clawfoot Tub"] },
      { id: "r2", name: "Maharaja Grand Suite", price: 28000, capacity: 4, beds: "2 King", size: "150 m²", amenities: ["Palace View", "Private Dressing Room", "Butler", "Banquet"] },
    ],
  },
  {
    id: "andaman-coral-resort",
    img: IMG_ANDAMAN,
    name: "Andaman Coral Bay Resort",
    location: "Havelock Island",
    state: "Andaman & Nicobar",
    country: "India",
    rating: 4.8,
    reviews: 445,
    price: 13500,
    tag: "Trending",
    description:
      "Surrounded by World Heritage coral reefs and the glass-clear Andaman Sea, this eco-luxe resort offers private beach access, world-class snorkelling, and secluded island tranquillity.",
    amenities: ["Private Beach", "Snorkelling", "Scuba Diving", "Infinity Pool", "Free WiFi", "Sea-View Restaurant", "Island Hopping"],
    rooms: [
      { id: "r1", name: "Sea View Beach Cottage", price: 13500, capacity: 2, beds: "1 King", size: "40 m²", amenities: ["Ocean View", "Hammock", "Outdoor Shower"] },
      { id: "r2", name: "Overwater Bungalow", price: 28000, capacity: 2, beds: "1 King", size: "65 m²", amenities: ["Glass Floor", "Direct Sea Access", "Butler", "Plunge Pool"] },
    ],
  },
  {
    id: "shimla-colonial-estate",
    img: IMG_SHIMLA,
    name: "Shimla Colonial Estate",
    location: "Shimla",
    state: "Himachal Pradesh",
    country: "India",
    rating: 4.6,
    reviews: 287,
    price: 6500,
    tag: "Romantic",
    description:
      "A lovingly restored Victorian-era bungalow wrapped in pine-forested hills, offering sweeping views over Shimla's colonial ridge. Fireside evenings, apple orchards, and timeless charm.",
    amenities: ["Valley View", "Apple Orchard Walks", "Fireplace", "Free WiFi", "Restaurant", "Cycling Tours", "Colonial Heritage Walk"],
    rooms: [
      { id: "r1", name: "Colonial Deluxe Room", price: 6500, capacity: 2, beds: "1 Queen", size: "40 m²", amenities: ["Hill View", "Fireplace", "Antique Decor"] },
      { id: "r2", name: "Heritage Suite", price: 12000, capacity: 4, beds: "2 King", size: "90 m²", amenities: ["Private Veranda", "Panoramic Windows", "Four-poster Bed"] },
    ],
  },
  {
    id: "munnar-tea-estate",
    img: IMG_MUNNAR,
    name: "Munnar Tea Estate Bungalow",
    location: "Munnar",
    state: "Kerala",
    country: "India",
    rating: 4.8,
    reviews: 356,
    price: 8500,
    tag: "Best Value",
    description:
      "High in the Western Ghats, this pristine planter's bungalow is cocooned by rolling carpets of tea. Sip freshly plucked brews on your private deck as morning mist clears over the hills.",
    amenities: ["Tea Tasting", "Plantation Walks", "Infinity Pool", "Free WiFi", "Organic Dining", "Spice Garden Tour", "Bird Watching"],
    rooms: [
      { id: "r1", name: "Planter's Room", price: 8500, capacity: 2, beds: "1 King", size: "45 m²", amenities: ["Tea Garden View", "Open Shower", "Sit-out"] },
      { id: "r2", name: "Estate Cottage", price: 14000, capacity: 4, beds: "2 King", size: "80 m²", amenities: ["Private Garden", "Fireplace", "Kitchenette", "Tea Deck"] },
    ],
  },
  {
    id: "rishikesh-river-resort",
    img: IMG_RISHIK,
    name: "Rishikesh Ganges River Resort",
    location: "Rishikesh",
    state: "Uttarakhand",
    country: "India",
    rating: 4.7,
    reviews: 412,
    price: 7000,
    tag: "Spiritual",
    description:
      "Perched on the banks of the holy Ganges with the Shivalik Hills as a backdrop, this resort combines spiritual serenity with adventure. Begin each day with sunrise yoga above the river.",
    amenities: ["Riverside Yoga", "Meditation Centre", "River Rafting", "Free WiFi", "Sattvic Restaurant", "Bungee Jumping", "Aarti Viewing"],
    rooms: [
      { id: "r1", name: "Ganga View Room", price: 7000, capacity: 2, beds: "1 King", size: "35 m²", amenities: ["River View", "Balcony", "Yoga Mat"] },
      { id: "r2", name: "Riverside Villa", price: 15000, capacity: 4, beds: "2 King", size: "100 m²", amenities: ["Private Ghat", "Plunge Pool", "Meditation Deck", "Butler"] },
    ],
  },
  {
    id: "coorg-coffee-plantation",
    img: IMG_COORG,
    name: "Coorg Coffee Plantation Stay",
    location: "Madikeri",
    state: "Karnataka",
    country: "India",
    rating: 4.7,
    reviews: 291,
    price: 9000,
    tag: "Countryside",
    description:
      "Hidden in the misty Kodagu hills among hectares of coffee and cardamom, this boutique plantation stay offers earthy luxury. Trek jungle trails, spot hornbills, and wake to fresh-brewed estate coffee.",
    amenities: ["Coffee Plantation Tour", "Waterfall Trek", "Infinity Pool", "Free WiFi", "Plantation Dining", "Bird Watching", "Bonfire"],
    rooms: [
      { id: "r1", name: "Plantation Cottage", price: 9000, capacity: 2, beds: "1 Queen", size: "50 m²", amenities: ["Coffee Garden View", "Stone Bath", "Private Verandah"] },
      { id: "r2", name: "Planter's Villa", price: 16000, capacity: 6, beds: "3 King", size: "150 m²", amenities: ["Private Pool", "Full Kitchen", "Valley View", "Butler"] },
    ],
  },
  {
    id: "rann-kutch-luxury-camp",
    img: IMG_KUTCH,
    name: "Rann of Kutch White Desert Camp",
    location: "Dhordo",
    state: "Gujarat",
    country: "India",
    rating: 4.8,
    reviews: 198,
    price: 10000,
    tag: "Premium",
    description:
      "Step onto the vast, surreal white salt flats of the Rann of Kutch in a luxury tented resort. Witness Gujarati folk art, galaxy-lit nights, and an otherworldly moonlit landscape.",
    amenities: ["Salt Flat Tours", "Folk Dance Shows", "Camel Rides", "Photography Walks", "Free WiFi", "Gujarati Thali", "Craft Bazaar"],
    rooms: [
      { id: "r1", name: "Luxury Kutch Tent", price: 10000, capacity: 2, beds: "1 King", size: "45 m²", amenities: ["Salt Flat View", "AC", "En-suite Bath"] },
      { id: "r2", name: "Presidential Desert Villa", price: 20000, capacity: 4, beds: "2 King", size: "90 m²", amenities: ["Private Deck", "Butler", "Outdoor Tub", "Bonfire Pit"] },
    ],
  },
];
