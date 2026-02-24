import heroBg from "@/assests/hero-bg.jpg";
import { useEffect, useRef, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Star, MapPin, ChevronLeft, ChevronRight } from "lucide-react";

/* ── Slide data ──────────────────────────────────────────────────────── */
const slides = [
  {
    src: heroBg,
    alt: "Luxury resort by the sea",
  },
  {
    src: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1600&q=80",
    alt: "Elegant infinity pool with mountain backdrop",
  },
  {
    src: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&q=80",
    alt: "Tropical overwater villa at sunset",
  },
  {
    src: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=1600&q=80",
    alt: "Luxury hotel suite with panoramic view",
  },
];

const INTERVAL_MS = 5000; // auto-advance every 5 s

/* ── Component ───────────────────────────────────────────────────────── */
const HeroSection = () => {
  const [current, setCurrent] = useState(0);
  const [animKey, setAnimKey] = useState(0);   // forces KB animation restart
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const goTo = useCallback((idx: number) => {
    setCurrent(idx);
    setAnimKey((k) => k + 1);
  }, []);

  const next = useCallback(() => goTo((current + 1) % slides.length), [current, goTo]);
  const prev = useCallback(() => goTo((current - 1 + slides.length) % slides.length), [current, goTo]);

  /* Auto-advance */
  useEffect(() => {
    timerRef.current = setTimeout(next, INTERVAL_MS);
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [current, next]);

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden">

      {/* ── Carousel slides ─────────────────────────────────────── */}
      {slides.map((slide, idx) => (
        <div
          key={idx}
          className="absolute inset-0 transition-opacity duration-1000"
          style={{ opacity: idx === current ? 1 : 0, zIndex: idx === current ? 1 : 0 }}
        >
          <img
            key={idx === current ? animKey : undefined}  // restart animation on active
            src={slide.src}
            alt={slide.alt}
            className="absolute inset-0 w-full h-full object-cover object-center hero-kb-zoom"
          />
        </div>
      ))}

      {/* ── Gradient overlay ────────────────────────────────────── */}
      <div className="absolute inset-0 hero-overlay" style={{ zIndex: 2 }} />

      {/* ── Decorative orbs ─────────────────────────────────────── */}
      <div
        className="absolute top-24 left-12 w-64 h-64 rounded-full bg-primary/10 blur-3xl animate-float-slow pointer-events-none"
        style={{ zIndex: 3 }}
      />
      <div
        className="absolute bottom-24 right-12 w-80 h-80 rounded-full bg-primary/8 blur-3xl animate-float pointer-events-none"
        style={{ zIndex: 3, animationDelay: "2s" }}
      />

      {/* ── Main hero content ────────────────────────────────────── */}
      <div className="relative z-10 container mx-auto px-4 text-center" style={{ zIndex: 4 }}>

        {/* Badge */}
        <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-6 animate-fade-in-down">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-white/90 text-xs font-medium tracking-widest uppercase">
            India's Finest Stays
          </span>
        </div>

        {/* Headline */}
        <h1
          className="text-5xl md:text-7xl font-display font-bold text-white leading-tight mb-6 animate-fade-in-up"
          style={{ animationDelay: "0.15s" }}
        >
          Discover Your Perfect
          <br />
          <span className="text-gradient">Indian Getaway</span>
        </h1>

        {/* Subheading */}
        <p
          className="text-white/70 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in-up"
          style={{ animationDelay: "0.3s" }}
        >
          Handpicked luxury stays across Kerala, Rajasthan, Goa and beyond —
          curated for travellers who want the very best of India.
        </p>

        {/* CTA buttons */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up"
          style={{ animationDelay: "0.45s" }}
        >
          <Link
            to="/destination/kerala"
            className="group flex items-center gap-2 bg-primary text-primary-foreground px-7 py-3.5 rounded-xl font-semibold hover:opacity-95 hover:scale-105 transition-all duration-300 animate-pulse-glow"
          >
            Explore Destinations
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            to="/hotels"
            className="flex items-center gap-2 glass text-white px-7 py-3.5 rounded-xl font-semibold hover:bg-white/20 transition-all duration-300"
          >
            Browse All Hotels
          </Link>
        </div>

        {/* Trust badges */}
        <div
          className="flex flex-wrap items-center justify-center gap-6 mt-14 animate-fade-in-up"
          style={{ animationDelay: "0.6s" }}
        >
          {[
            { icon: Star, text: "4.8 Avg Rating" },
            { icon: MapPin, text: "8+ Indian States" },
            { icon: Star, text: "25K+ Happy Guests" },
          ].map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center gap-2 text-white/60 text-sm">
              <Icon className="w-4 h-4 text-primary" />
              {text}
            </div>
          ))}
        </div>
      </div>

      {/* ── Prev / Next arrows ──────────────────────────────────── */}
      <button
        onClick={prev}
        aria-label="Previous slide"
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full glass flex items-center justify-center text-white hover:bg-white/25 hover:scale-110 transition-all duration-200"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={next}
        aria-label="Next slide"
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full glass flex items-center justify-center text-white hover:bg-white/25 hover:scale-110 transition-all duration-200"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* ── Dot indicators ──────────────────────────────────────── */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => goTo(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`rounded-full transition-all duration-300 ${idx === current
                ? "w-7 h-2.5 bg-primary"
                : "w-2.5 h-2.5 bg-white/40 hover:bg-white/70"
              }`}
          />
        ))}
      </div>

      {/* ── Bottom fade to page ──────────────────────────────────── */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent z-10" />
    </section>
  );
};

export default HeroSection;
