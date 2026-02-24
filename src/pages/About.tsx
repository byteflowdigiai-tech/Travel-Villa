import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
    ArrowRight, MapPin, Shield, Star, Users, Heart,
    Globe, Award, Phone, Mail, CheckCircle2,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// ── Data ──────────────────────────────────────────────────────────────────────
const stats = [
    { icon: MapPin, value: "8+", label: "States Covered" },
    { icon: Star, value: "4.8", label: "Average Rating" },
    { icon: Users, value: "25K+", label: "Happy Travellers" },
    { icon: Globe, value: "12+", label: "Curated Properties" },
];

const values = [
    { icon: Shield, title: "Trust & Transparency", desc: "Every price, every policy — completely upfront. No hidden charges, ever." },
    { icon: Star, title: "Curated Excellence", desc: "Only the finest properties make our list, each personally vetted by our team." },
    { icon: Heart, title: "Personalised Care", desc: "We treat every traveller as a guest, not a booking reference." },
    { icon: Award, title: "Award-Winning Service", desc: "Recognised by Travel+Leisure India for Best Boutique Travel Platform 2024." },
];

const offerings = [
    "Handpicked luxury stays across 8 Indian states",
    "24 × 7 concierge support before, during & after your trip",
    "Best-price guarantee on all listed properties",
    "Exclusive member deals and early-bird offers",
    "Expert travel advisors with on-ground knowledge",
    "Seamless digital booking with instant confirmation",
];

// ─────────────────────────────────────────────────────────────────────────────
const About = () => {
    const pageRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const els = pageRef.current?.querySelectorAll<HTMLElement>(".reveal");
        if (!els) return;
        const obs = new IntersectionObserver(
            (entries) =>
                entries.forEach((e) => {
                    if (e.isIntersecting) {
                        e.target.classList.add("revealed");
                        obs.unobserve(e.target);
                    }
                }),
            { threshold: 0.1 }
        );
        els.forEach((el) => obs.observe(el));
        return () => obs.disconnect();
    }, []);

    return (
        <div ref={pageRef} className="min-h-screen bg-background">
            <Navbar />

            {/* ── HERO ── */}
            <section className="relative pt-16">
                <div className="relative h-[420px] md:h-[520px] overflow-hidden">
                    <img
                        src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1600&q=80"
                        alt="Travel Villa story"
                        className="w-full h-full object-cover object-center hero-zoom"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
                    <div className="absolute inset-0 flex items-center">
                        <div className="container mx-auto px-6">
                            <p className="text-primary text-sm font-medium tracking-[0.25em] uppercase mb-3 animate-fade-in-down">
                                Our Story
                            </p>
                            <h1 className="text-4xl md:text-6xl font-display font-bold text-white leading-tight mb-4 animate-fade-in-up delay-100">
                                Crafting Journeys <br className="hidden md:block" />
                                Worth Remembering
                            </h1>
                            <p className="text-white/70 max-w-lg text-base md:text-lg leading-relaxed animate-fade-in-up delay-200">
                                Born from a love of travel and a belief that every stay should feel extraordinary.
                            </p>
                        </div>
                    </div>
                    <div className="absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-background to-transparent" />
                </div>
            </section>

            {/* ── STATS STRIP ── */}
            <section className="py-14 bg-muted/40">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {stats.map(({ icon: Icon, value, label }, i) => (
                            <div
                                key={label}
                                className="reveal text-center flex flex-col items-center gap-3"
                                style={{ transitionDelay: `${i * 100}ms` }}
                            >
                                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                                    <Icon className="w-6 h-6 text-primary" />
                                </div>
                                <p className="text-3xl md:text-4xl font-display font-bold text-foreground">
                                    {value}
                                </p>
                                <p className="text-muted-foreground text-sm">{label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── OUR STORY ── */}
            <section className="py-20 bg-background">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
                        {/* Text */}
                        <div className="reveal reveal-left">
                            <p className="text-primary text-sm font-medium tracking-[0.2em] uppercase mb-2">
                                Who We Are
                            </p>
                            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-5">
                                Our Story
                            </h2>
                            <p className="text-muted-foreground leading-relaxed mb-4">
                                Founded in 2019, Travel Villa began as a passion project — two travellers
                                frustrated by generic booking sites that ignored the soul of a destination.
                                We set out to change that by personally visiting and handpicking properties
                                that reflect the culture, warmth, and beauty of India.
                            </p>
                            <p className="text-muted-foreground leading-relaxed mb-6">
                                Today, we work with over 12 curated properties across 8 Indian states,
                                helping thousands of travellers create memories that last a lifetime.
                            </p>
                            <ul className="space-y-3">
                                {offerings.map((item, i) => (
                                    <li
                                        key={item}
                                        className="reveal flex items-start gap-3 text-sm text-foreground"
                                        style={{ transitionDelay: `${i * 100}ms` }}
                                    >
                                        <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Image collage */}
                        <div className="reveal reveal-right grid grid-cols-2 gap-4">
                            {/* Founder placeholder frame */}
                            <div className="rounded-2xl h-48 w-full shadow-md border border-border bg-muted/40 flex flex-col items-center justify-center gap-2">
                                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-1">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                                    </svg>
                                </div>
                                <span className="font-display font-bold text-foreground text-base tracking-wide">Founder</span>
                            </div>
                            <img
                                src="https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?w=500&q=80"
                                alt="Rajasthan — Blue City, Jodhpur"
                                className="rounded-2xl object-cover h-48 w-full mt-6 hover:scale-105 transition-transform duration-500 shadow-md"
                            />
                            <img
                                src="https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=500&q=80"
                                alt="Goa beach"
                                className="rounded-2xl object-cover h-48 w-full -mt-6 hover:scale-105 transition-transform duration-500 shadow-md"
                            />
                            <img
                                src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&q=80"
                                alt="Himalayan view"
                                className="rounded-2xl object-cover h-48 w-full hover:scale-105 transition-transform duration-500 shadow-md"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* ── CORE VALUES ── */}
            <section className="py-20 bg-muted/30">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-14 reveal">
                        <p className="text-primary text-sm font-medium tracking-[0.2em] uppercase mb-2">
                            What We Stand For
                        </p>
                        <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
                            Our Core Values
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {values.map(({ icon: Icon, title, desc }, i) => (
                            <div
                                key={title}
                                className="reveal card-sheen glow-hover bg-card border border-border rounded-2xl p-6 hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
                                style={{ transitionDelay: `${i * 80}ms` }}
                            >
                                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                                    <Icon className="w-6 h-6 text-primary" />
                                </div>
                                <h3 className="font-display text-lg font-bold text-foreground mb-2">{title}</h3>
                                <p className="text-muted-foreground text-sm leading-relaxed">{desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── MISSION & VISION ── */}
            <section className="relative py-24 overflow-hidden">
                <img
                    src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=80"
                    alt="Mountains at sunrise"
                    className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/65" />
                <div className="relative z-10 container mx-auto px-6">
                    <div className="text-center mb-12 reveal">
                        <p className="text-primary text-sm font-medium tracking-[0.2em] uppercase mb-2">
                            What Drives Us
                        </p>
                        <h2 className="text-3xl md:text-4xl font-display font-bold text-white">
                            Mission & Vision
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        {[
                            {
                                label: "Our Mission",
                                text: "To make luxury travel in India accessible, transparent, and deeply memorable — one exceptional stay at a time.",
                            },
                            {
                                label: "Our Vision",
                                text: "To become India's most trusted curated travel platform, where every journey begins with confidence and ends with a story worth sharing.",
                            },
                        ].map(({ label, text }, i) => (
                            <div
                                key={label}
                                className="reveal glass glow-hover rounded-2xl p-8 hover:bg-white/15 transition-all duration-300 hover:-translate-y-1"
                                style={{ transitionDelay: `${i * 150}ms` }}
                            >
                                <h3 className="font-display text-xl font-bold text-primary mb-3">{label}</h3>
                                <p className="text-white/80 leading-relaxed">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── CONTACT CTA ── */}
            <section className="py-20 bg-background">
                <div className="container mx-auto px-6">
                    <div className="reveal bg-primary/5 border border-primary/20 rounded-3xl p-10 md:p-16 text-center max-w-3xl mx-auto">
                        <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
                            Ready to Plan Your Trip?
                        </h2>
                        <p className="text-muted-foreground mb-8 text-base leading-relaxed">
                            Our travel experts are ready to craft your perfect Indian escape.
                            Get in touch today and let's start planning.
                        </p>
                        <div className="flex flex-wrap justify-center gap-4 mb-8">
                            <a href="tel:+919876543210" className="flex items-center gap-2 text-sm text-foreground hover:text-primary transition-colors">
                                <Phone className="w-4 h-4 text-primary" /> +91 98765 43210
                            </a>
                            <a href="mailto:hello@travelvilla.in" className="flex items-center gap-2 text-sm text-foreground hover:text-primary transition-colors">
                                <Mail className="w-4 h-4 text-primary" /> hello@travelvilla.in
                            </a>
                        </div>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link
                                to="/contact"
                                className="group inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3.5 rounded-xl font-semibold hover:opacity-90 hover:scale-105 transition-all duration-300"
                            >
                                Contact Us
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </Link>
                            <Link
                                to="/hotels"
                                className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
                            >
                                Or browse our hotels <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default About;
