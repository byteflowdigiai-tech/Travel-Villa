export interface Destination {
    id: string;       // slug used in the URL  e.g. "kerala"
    name: string;     // display name          e.g. "Kerala"
    state: string;    // must match hotel.state e.g. "Kerala"
    tagline: string;
    img: string;
    highlights: string[];
}

export const destinations: Destination[] = [
    {
        id: "kerala",
        name: "Kerala",
        state: "Kerala",
        tagline: "God's Own Country",
        img: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=900&q=80",
        highlights: ["Backwaters", "Tea Estates", "Beaches", "Ayurveda"],
    },
    {
        id: "rajasthan",
        name: "Rajasthan",
        state: "Rajasthan",
        tagline: "Land of Kings",
        img: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?w=900&q=80",
        highlights: ["Palaces", "Desert Camps", "Forts", "Folk Culture"],
    },
    {
        id: "goa",
        name: "Goa",
        state: "Goa",
        tagline: "Sun, Sand & Soul",
        img: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=900&q=80",
        highlights: ["Beaches", "Water Sports", "Nightlife", "Portuguese Heritage"],
    },
    {
        id: "himachal-pradesh",
        name: "Himachal Pradesh",
        state: "Himachal Pradesh",
        tagline: "Dev Bhoomi of the Himalayas",
        img: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=900&q=80",
        highlights: ["Snow Peaks", "Skiing", "Trekking", "Apple Orchards"],
    },
    {
        id: "karnataka",
        name: "Karnataka",
        state: "Karnataka",
        tagline: "One State, Many Worlds",
        img: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=900&q=80",
        highlights: ["Heritage Palaces", "Coffee Estates", "Wildlife", "Waterfalls"],
    },
    {
        id: "andaman",
        name: "Andaman Islands",
        state: "Andaman & Nicobar",
        tagline: "Paradise in the Bay of Bengal",
        img: "https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?w=900&q=80",
        highlights: ["Coral Reefs", "Scuba Diving", "Island Hopping", "Marine Life"],
    },
    {
        id: "uttarakhand",
        name: "Uttarakhand",
        state: "Uttarakhand",
        tagline: "Spiritual Adventure Awaits",
        img: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=900&q=80",
        highlights: ["Yoga & Meditation", "River Rafting", "Trekking", "Temples"],
    },
    {
        id: "gujarat",
        name: "Gujarat",
        state: "Gujarat",
        tagline: "The Land of the Rann",
        img: "https://images.unsplash.com/photo-1598970605070-a38a6ccd3a2d?w=900&q=80",
        highlights: ["White Desert", "Folk Arts", "Temples", "Wildlife Sanctuaries"],
    },
];
