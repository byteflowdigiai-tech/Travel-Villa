import { Link } from "react-router-dom";
import { Star, MapPin } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { hotels } from "@/data/hotels";

const allHotels = [...hotels].sort((a, b) => b.rating - a.rating);

// Inject Ken-Burns keyframes once at module level
if (typeof document !== "undefined" && !document.getElementById("kb-dest-anim")) {
  const s = document.createElement("style");
  s.id = "kb-dest-anim";
  s.textContent = `
        @keyframes kenBurnsDest {
            0%   { transform: scale(1.0); }
            50%  { transform: scale(1.12); }
            100% { transform: scale(1.0); }
        }
        .kb-dest { animation: kenBurnsDest 14s ease-in-out infinite; }
    `;
  document.head.appendChild(s);
}

const Destinations = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* ── Hero ── */}
      <section className="relative pt-16 overflow-hidden">
        <div className="relative h-[420px] md:h-[540px] overflow-hidden">
          {/* Ken Burns zoom image */}
          <img
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=80"
            alt="Our Destinations hero"
            className="kb-dest absolute inset-0 w-full h-full object-cover object-center"
          />

          {/* Dark gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-transparent" />
          <div className="absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-background to-transparent" />

          {/* Hero text */}
          <div className="absolute inset-0 flex items-center">
            <div className="container mx-auto px-6">
              <p className="text-primary text-sm font-medium tracking-[0.25em] uppercase mb-3 animate-fade-in-down">
                Explore
              </p>
              <h1 className="text-4xl md:text-6xl font-display font-bold text-white leading-tight mb-4 animate-fade-in-up delay-100">
                Our Destinations
              </h1>
              <p className="text-white/70 text-base md:text-lg max-w-lg leading-relaxed animate-fade-in-up delay-200">
                Discover handpicked luxury stays across the world's most breathtaking locations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Hotels Grid ── */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allHotels.map((h) => (
              <Link
                key={h.id}
                to={`/hotel/${h.id}`}
                className="glow-hover group bg-card rounded-xl overflow-hidden shadow-sm border border-border hover:shadow-xl transition-shadow duration-300"
              >
                <div className="relative overflow-hidden h-56">
                  <img
                    src={h.img}
                    alt={h.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <span className="absolute top-4 left-4 bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">
                    {h.tag}
                  </span>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-1 text-muted-foreground text-xs mb-1">
                    <MapPin className="w-3.5 h-3.5 text-primary" />
                    {h.location}, {h.country}
                  </div>
                  <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                    {h.name}
                  </h3>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-gold text-gold" />
                      <span className="text-sm font-medium text-foreground">{h.rating}</span>
                      <span className="text-xs text-muted-foreground">({h.reviews})</span>
                    </div>
                    <p className="text-foreground font-semibold">
                      Rs. {h.price}
                      <span className="text-muted-foreground font-normal text-sm"> /night</span>
                    </p>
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

export default Destinations;
