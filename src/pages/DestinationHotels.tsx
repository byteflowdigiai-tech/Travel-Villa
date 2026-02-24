import { useParams, Link } from "react-router-dom";
import { Star, MapPin, Wifi, Waves, Coffee, ArrowRight, ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { destinations } from "@/data/destinations";
import { hotels } from "@/data/hotels";

const tagColors: Record<string, string> = {
    Popular: "bg-teal-500",
    Trending: "bg-blue-500",
    Exclusive: "bg-purple-600",
    "Best Value": "bg-green-500",
    Premium: "bg-amber-500",
    Iconic: "bg-rose-500",
    Romantic: "bg-pink-500",
    "City Luxe": "bg-indigo-500",
    Heritage: "bg-orange-500",
    Countryside: "bg-lime-600",
    "Beach Escape": "bg-cyan-500",
    Adventure: "bg-sky-600",
    Spiritual: "bg-violet-500",
};

const DestinationHotels = () => {
    const { id } = useParams<{ id: string }>();
    const dest = destinations.find((d) => d.id === id);

    // Filter hotels that match this destination's state
    const matched = dest ? hotels.filter((h) => h.state === dest.state) : [];

    if (!dest) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-background">
                <div className="text-center">
                    <p className="text-2xl font-bold text-foreground mb-4">Destination not found.</p>
                    <Link to="/" className="text-primary underline">Go Home</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background">
            <Navbar />

            {/* ── Hero Banner ── */}
            <section className="relative pt-16">
                <div className="relative h-72 md:h-[420px] overflow-hidden">
                    <img
                        src={dest.img}
                        alt={dest.name}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-transparent" />
                    <div className="absolute inset-0 flex items-end pb-10">
                        <div className="container mx-auto px-6">
                            {/* Breadcrumb */}
                            <Link
                                to="/"
                                className="inline-flex items-center gap-1.5 text-white/60 hover:text-white text-sm mb-4 transition-colors"
                            >
                                <ArrowLeft className="w-4 h-4" /> Back to Destinations
                            </Link>
                            <div className="flex items-center gap-2 text-white/70 text-sm mb-2">
                                <MapPin className="w-4 h-4 text-primary" />
                                India
                            </div>
                            <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-2 leading-tight">
                                {dest.name}
                            </h1>
                            <p className="text-white/70 text-base md:text-lg italic mb-4">{dest.tagline}</p>
                            {/* Highlights */}
                            <div className="flex flex-wrap gap-2">
                                {dest.highlights.map((h) => (
                                    <span
                                        key={h}
                                        className="text-xs bg-white/20 backdrop-blur-sm text-white px-3 py-1 rounded-full"
                                    >
                                        {h}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Hotels List ── */}
            <section className="py-12">
                <div className="container mx-auto px-4">
                    <p className="text-sm text-muted-foreground mb-8">
                        <span className="font-semibold text-foreground">{matched.length}</span>{" "}
                        luxury {matched.length === 1 ? "stay" : "stays"} found in{" "}
                        <span className="text-primary font-medium">{dest.name}</span>
                    </p>

                    {matched.length === 0 ? (
                        <div className="text-center py-24">
                            <p className="text-muted-foreground text-lg mb-4">
                                No hotels listed for {dest.name} yet. Check back soon!
                            </p>
                            <Link to="/hotels" className="text-primary underline text-sm">
                                Browse all hotels
                            </Link>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                            {matched.map((hotel) => (
                                <Link
                                    key={hotel.id}
                                    to={`/hotel/${hotel.id}`}
                                    className="group bg-card border border-border rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
                                >
                                    {/* Image */}
                                    <div className="relative overflow-hidden h-56">
                                        <img
                                            src={hotel.img}
                                            alt={hotel.name}
                                            loading="lazy"
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                        />
                                        <span
                                            className={`absolute top-4 left-4 text-white text-xs font-semibold px-3 py-1 rounded-full shadow ${tagColors[hotel.tag] ?? "bg-primary"
                                                }`}
                                        >
                                            {hotel.tag}
                                        </span>
                                        <span className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm text-white text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1">
                                            <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                                            {hotel.rating}
                                        </span>
                                    </div>

                                    {/* Body */}
                                    <div className="p-5 flex flex-col gap-3">
                                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                            <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
                                            {hotel.location}, {hotel.state}
                                        </div>

                                        <h3 className="font-display text-xl font-bold text-foreground leading-snug group-hover:text-primary transition-colors">
                                            {hotel.name}
                                        </h3>

                                        <p className="text-muted-foreground text-sm line-clamp-2 leading-relaxed">
                                            {hotel.description}
                                        </p>

                                        {/* Amenity icons */}
                                        <div className="flex items-center gap-3 text-xs text-muted-foreground">
                                            {hotel.amenities.some((a) => a.toLowerCase().includes("wifi")) && (
                                                <span className="flex items-center gap-1">
                                                    <Wifi className="w-3.5 h-3.5 text-primary" /> WiFi
                                                </span>
                                            )}
                                            {hotel.amenities.some((a) => a.toLowerCase().includes("pool")) && (
                                                <span className="flex items-center gap-1">
                                                    <Waves className="w-3.5 h-3.5 text-primary" /> Pool
                                                </span>
                                            )}
                                            {hotel.amenities.some(
                                                (a) =>
                                                    a.toLowerCase().includes("restaurant") ||
                                                    a.toLowerCase().includes("dining")
                                            ) && (
                                                    <span className="flex items-center gap-1">
                                                        <Coffee className="w-3.5 h-3.5 text-primary" /> Dining
                                                    </span>
                                                )}
                                        </div>

                                        <div className="border-t border-border pt-3 flex items-center justify-between">
                                            <div className="text-xs text-muted-foreground">
                                                <span className="font-medium text-foreground">{hotel.reviews}</span> reviews
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <div className="text-right">
                                                    <span className="text-lg font-bold text-foreground">
                                                        Rs. {hotel.price.toLocaleString("en-IN")}
                                                    </span>
                                                    <span className="text-xs text-muted-foreground"> /night</span>
                                                </div>
                                                <span className="inline-flex items-center gap-1 bg-primary text-primary-foreground text-xs font-semibold px-3 py-1.5 rounded-lg">
                                                    Book <ArrowRight className="w-3 h-3" />
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default DestinationHotels;
