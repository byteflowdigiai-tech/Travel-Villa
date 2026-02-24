import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MapPin } from "lucide-react";
import { destinations } from "@/data/destinations";
import { hotels } from "@/data/hotels";

const FeaturedDestinations = () => {
  const sectionRef = useRef<HTMLElement>(null);

  // Scroll reveal for section
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const items = section.querySelectorAll<HTMLElement>(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
          }
        });
      },
      { threshold: 0.1 }
    );
    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="destinations" className="py-24 bg-background overflow-hidden">
      <div className="container mx-auto px-4">

        {/* Section Header */}
        <div className="text-center mb-14 reveal">
          <p className="text-primary text-sm font-medium tracking-[0.2em] uppercase mb-2">
            Explore India
          </p>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-3">
            Popular Destinations
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-sm md:text-base">
            Click any destination to browse all luxury stays available in that region.
          </p>
        </div>

        {/* Destination Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {destinations.map((dest, i) => {
            const hotelCount = hotels.filter((h) => h.state === dest.state).length;
            return (
              <Link
                key={dest.id}
                to={`/destination/${dest.id}`}
                className="reveal card-sheen glow-hover-lg group relative overflow-hidden rounded-2xl aspect-[3/4] shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
                style={{ transitionDelay: `${i * 70}ms`, animationDelay: `${i * 70}ms` }}
              >
                {/* Background Image */}
                <img
                  src={dest.img}
                  alt={dest.name}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-112 transition-transform duration-700"
                />

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent group-hover:via-black/40 transition-all duration-500" />

                {/* Top badge */}
                <div className="absolute top-3 left-3 glass px-2 py-1 rounded-full flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-white/80" />
                  <span className="text-white/80 text-[10px]">India</span>
                </div>

                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-4">
                  <h3 className="font-display text-xl font-bold text-white leading-tight mb-1 group-hover:text-primary transition-colors duration-300">
                    {dest.name}
                  </h3>
                  <p className="text-white/70 text-xs italic mb-3">{dest.tagline}</p>

                  {/* Highlights pills */}
                  <div className="flex flex-wrap gap-1 mb-3">
                    {dest.highlights.slice(0, 2).map((h) => (
                      <span
                        key={h}
                        className="text-[10px] bg-white/20 backdrop-blur-sm text-white px-2 py-0.5 rounded-full"
                      >
                        {h}
                      </span>
                    ))}
                  </div>

                  {/* Hotel count badge */}
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-white/80">
                      <span className="font-bold text-white">{hotelCount}</span>{" "}
                      {hotelCount === 1 ? "hotel" : "hotels"}
                    </span>
                    <span className="flex items-center gap-1 text-xs bg-primary text-primary-foreground px-2.5 py-1 rounded-full font-medium group-hover:bg-white group-hover:text-primary transition-all duration-300 group-hover:scale-105">
                      Explore <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* View All Button */}
        <div className="text-center mt-14 reveal">
          <Link
            to="/hotels"
            className="group inline-flex items-center gap-2 border border-primary text-primary px-8 py-3.5 rounded-xl font-medium hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/20"
          >
            Browse All Hotels
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

      </div>
    </section>
  );
};

export default FeaturedDestinations;
