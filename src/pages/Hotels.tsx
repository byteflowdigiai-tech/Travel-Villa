import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Star, MapPin, Wifi, Coffee, Waves, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { hotels } from "@/data/hotels";

const Hotels = () => {
    const gridRef = useRef<HTMLDivElement>(null);

    const allHotels = [...hotels].sort((a, b) => b.rating - a.rating);

    // Stagger cards on mount
    useEffect(() => {
        const cards = gridRef.current?.querySelectorAll<HTMLElement>(".hotel-card");
        if (!cards) return;
        cards.forEach((card, i) => {
            card.style.opacity = "0";
            card.style.transform = "translateY(30px)";
            setTimeout(() => {
                card.style.transition = "opacity 0.5s ease, transform 0.5s ease";
                card.style.opacity = "1";
                card.style.transform = "translateY(0)";
            }, i * 60);
        });
    }, []);

    return (
        <div className="min-h-screen bg-background">
            <Navbar />

            {/* ── Hero Banner ── */}
            <section className="relative pt-16 pb-0 overflow-hidden">
                <div className="relative h-72 md:h-96 overflow-hidden">
                    <img
                        src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1600&q=80"
                        alt="Luxury hotel lobby"
                        className="w-full h-full object-cover hero-zoom"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
                    <div className="absolute inset-0 flex items-center">
                        <div className="container mx-auto px-6">
                            <p className="text-primary text-sm font-medium tracking-[0.25em] uppercase mb-3 animate-fade-in-down">
                                World-Class Stays
                            </p>
                            <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-4 leading-tight animate-fade-in-up delay-100">
                                Luxury Hotels
                            </h1>
                            <p className="text-white/70 text-base md:text-lg max-w-lg animate-fade-in-up delay-200">
                                Discover {hotels.length} handpicked properties where elegance meets comfort across India.
                            </p>
                        </div>
                    </div>
                </div>
            </section>


            {/* ── Hotels Grid ── */}
            <section className="py-12">
                <div className="container mx-auto px-4">
                    <p className="text-sm text-muted-foreground mb-8">
                        Showing <span className="font-semibold text-foreground">{allHotels.length}</span> properties
                    </p>

                    <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                        {allHotels.map((hotel, i) => (
                            <Link
                                key={hotel.id}
                                to={`/hotel/${hotel.id}`}
                                className="hotel-card card-sheen glow-hover group bg-card border border-border rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
                                style={{ opacity: 0 }}
                            >
                                {/* Image */}
                                <div className="relative overflow-hidden h-60">
                                    <img
                                        src={hotel.img}
                                        alt={hotel.name}
                                        loading="lazy"
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                    {/* Tag */}
                                    <span
                                        className="absolute top-4 left-4 bg-primary/80 text-white text-xs font-semibold px-3 py-1 rounded-full shadow"
                                    >
                                        {hotel.tag}
                                    </span>
                                    {/* Rating chip */}
                                    <span className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm text-white text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1">
                                        <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                                        {hotel.rating}
                                    </span>
                                    {/* Hover gradient sweep */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                </div>

                                {/* Body */}
                                <div className="p-5 flex flex-col gap-3">
                                    {/* Location */}
                                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                        <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
                                        {hotel.location}, {hotel.country}
                                    </div>

                                    {/* Name */}
                                    <h3 className="font-display text-xl font-bold text-foreground leading-snug group-hover:text-primary transition-colors">
                                        {hotel.name}
                                    </h3>

                                    {/* Description */}
                                    <p className="text-muted-foreground text-sm line-clamp-2 leading-relaxed">
                                        {hotel.description}
                                    </p>

                                    {/* Quick amenity icons */}
                                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                                        {hotel.amenities.some((a) => a.toLowerCase().includes("wifi")) && (
                                            <span className="flex items-center gap-1"><Wifi className="w-3.5 h-3.5 text-primary" /> WiFi</span>
                                        )}
                                        {hotel.amenities.some((a) => a.toLowerCase().includes("pool")) && (
                                            <span className="flex items-center gap-1"><Waves className="w-3.5 h-3.5 text-primary" /> Pool</span>
                                        )}
                                        {hotel.amenities.some((a) => a.toLowerCase().includes("restaurant") || a.toLowerCase().includes("dining")) && (
                                            <span className="flex items-center gap-1"><Coffee className="w-3.5 h-3.5 text-primary" /> Dining</span>
                                        )}
                                    </div>

                                    <div className="border-t border-border pt-3 flex items-center justify-between">
                                        <div className="text-xs text-muted-foreground">
                                            <span className="font-medium text-foreground">{hotel.reviews}</span> reviews
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <div className="text-right">
                                                <span className="text-lg font-bold text-foreground">Rs. {hotel.price}</span>
                                                <span className="text-xs text-muted-foreground"> /night</span>
                                            </div>
                                            <span className="inline-flex items-center gap-1 bg-primary text-primary-foreground text-xs font-semibold px-3 py-1.5 rounded-lg group-hover:gap-2 transition-all">
                                                View <ArrowRight className="w-3 h-3" />
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default Hotels;
