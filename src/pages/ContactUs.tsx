import { useState, useEffect, useRef } from "react";
import {
    Phone,
    Mail,
    MapPin,
    Clock,
    Send,
    CheckCircle2,
    Instagram,
    Facebook,
    Twitter,
    Youtube,
    MessageCircle,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// ── Contact Info Cards ────────────────────────────────────────────────────
const contactCards = [
    {
        icon: Phone,
        title: "Call Us",
        lines: ["+91 98765 43210", "+91 11234 56789"],
        sub: "Mon – Sat, 9 AM – 7 PM IST",
        href: "tel:+919876543210",
        cta: "Call Now",
    },
    {
        icon: Mail,
        title: "Email Us",
        lines: ["hello@travelvilla.in", "support@travelvilla.in"],
        sub: "We reply within 4 hours",
        href: "mailto:hello@travelvilla.in",
        cta: "Send Email",
    },
    {
        icon: MapPin,
        title: "Visit Us",
        lines: ["12 MG Road, Indiranagar,", "Bengaluru, Karnataka 560038"],
        sub: "Open Mon – Fri, 10 AM – 6 PM",
        href: "https://maps.google.com",
        cta: "Get Directions",
    },
    {
        icon: Clock,
        title: "Working Hours",
        lines: ["Mon – Sat: 9 AM – 7 PM", "Sunday: 10 AM – 4 PM"],
        sub: "24 × 7 emergency helpline",
        href: null,
        cta: null,
    },
];

// ── Social Links ─────────────────────────────────────────────────────────
const socials = [
    { icon: Instagram, label: "Instagram", href: "#", color: "hover:text-pink-500" },
    { icon: Facebook, label: "Facebook", href: "#", color: "hover:text-blue-600" },
    { icon: Twitter, label: "Twitter", href: "#", color: "hover:text-sky-500" },
    { icon: Youtube, label: "YouTube", href: "#", color: "hover:text-red-500" },
    { icon: MessageCircle, label: "WhatsApp", href: "#", color: "hover:text-green-500" },
];

// ──────────────────────────────────────────────────────────────────────────
const ContactUs = () => {
    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
    });
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);
    const pageRef = useRef<HTMLDivElement>(null);

    // Scroll-reveal
    useEffect(() => {
        const els = pageRef.current?.querySelectorAll<HTMLElement>(".reveal");
        if (!els) return;
        const obs = new IntersectionObserver(
            (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("revealed"); obs.unobserve(e.target); } }),
            { threshold: 0.1 }
        );
        els.forEach((el) => obs.observe(el));
        return () => obs.disconnect();
    }, []);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        // Simulate submission
        setTimeout(() => {
            setLoading(false);
            setSubmitted(true);
        }, 1500);
    };

    return (
        <div ref={pageRef} className="min-h-screen bg-background">
            <Navbar />

            {/* ── HERO ── */}
            <section className="relative pt-16">
                <div className="relative h-64 md:h-80 overflow-hidden">
                    <img
                        src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&q=80"
                        alt="Contact Travel Villa"
                        className="w-full h-full object-cover object-top hero-zoom"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/20" />
                    <div className="absolute inset-0 flex items-center">
                        <div className="container mx-auto px-6">
                            <p className="text-primary text-sm font-medium tracking-[0.25em] uppercase mb-3 animate-fade-in-down">
                                We'd Love to Hear From You
                            </p>
                            <h1 className="text-4xl md:text-6xl font-display font-bold text-white leading-tight animate-fade-in-up delay-100">
                                Contact Us
                            </h1>
                            <p className="text-white/70 text-base md:text-lg max-w-lg mt-3 animate-fade-in-up delay-200">
                                Our team is ready to help you plan your perfect journey across India.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── CONTACT INFO CARDS ── */}
            <section className="py-14 bg-background">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {contactCards.map(({ icon: Icon, title, lines, sub, href, cta }, i) => (
                            <div
                                key={title}
                                className="reveal card-sheen glow-hover bg-card border border-border rounded-2xl p-6 hover:shadow-lg hover:-translate-y-2 transition-all duration-300 group flex flex-col gap-4"
                                style={{ transitionDelay: `${i * 80}ms` }}
                            >
                                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                                    <Icon className="w-6 h-6 text-primary" />
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                                        {title}
                                    </h3>
                                    {lines.map((line) => (
                                        <p key={line} className="text-foreground text-sm font-medium">
                                            {line}
                                        </p>
                                    ))}
                                    <p className="text-muted-foreground text-xs mt-1">{sub}</p>
                                </div>
                                {href && cta && (
                                    <a
                                        href={href}
                                        target={href.startsWith("http") ? "_blank" : undefined}
                                        rel="noreferrer"
                                        className="inline-flex items-center gap-1.5 text-primary text-sm font-medium hover:underline"
                                    >
                                        {cta} →
                                    </a>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── FORM + MAP ── */}
            <section className="py-10 pb-20 bg-muted/30">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

                        {/* ─ Contact Form ─ */}
                        <div className="reveal reveal-left glow-hover bg-card border border-border rounded-2xl p-8 shadow-sm">
                            <h2 className="text-2xl font-display font-bold text-foreground mb-1">
                                Send Us a Message
                            </h2>
                            <p className="text-muted-foreground text-sm mb-7">
                                Fill in the form and our team will get back to you within hours.
                            </p>

                            {submitted ? (
                                <div className="flex flex-col items-center justify-center text-center py-12 gap-4">
                                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                                        <CheckCircle2 className="w-8 h-8 text-primary" />
                                    </div>
                                    <h3 className="text-xl font-display font-bold text-foreground">
                                        Message Sent!
                                    </h3>
                                    <p className="text-muted-foreground text-sm max-w-xs">
                                        Thank you for reaching out. We'll be in touch with you
                                        shortly.
                                    </p>
                                    <button
                                        onClick={() => { setSubmitted(false); setForm({ name: "", email: "", phone: "", subject: "", message: "" }); }}
                                        className="mt-2 text-primary text-sm font-medium hover:underline"
                                    >
                                        Send another message
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-5">
                                    {/* Name + Email */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                        <div>
                                            <label className="block text-sm font-medium text-foreground mb-1.5">
                                                Full Name <span className="text-primary">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                name="name"
                                                required
                                                value={form.name}
                                                onChange={handleChange}
                                                placeholder="Your full name"
                                                className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-foreground mb-1.5">
                                                Email Address <span className="text-primary">*</span>
                                            </label>
                                            <input
                                                type="email"
                                                name="email"
                                                required
                                                value={form.email}
                                                onChange={handleChange}
                                                placeholder="Your email"
                                                className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition"
                                            />
                                        </div>
                                    </div>

                                    {/* Phone + Subject */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                        <div>
                                            <label className="block text-sm font-medium text-foreground mb-1.5">
                                                Phone Number
                                            </label>
                                            <input
                                                type="tel"
                                                name="phone"
                                                value={form.phone}
                                                onChange={handleChange}
                                                placeholder="+91 XXXXX XXXXX"
                                                className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-foreground mb-1.5">
                                                Subject <span className="text-primary">*</span>
                                            </label>
                                            <select
                                                name="subject"
                                                required
                                                value={form.subject}
                                                onChange={handleChange}
                                                className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 transition"
                                            >
                                                <option value="">Select a topic</option>
                                                <option value="booking">Hotel Booking</option>
                                                <option value="cancellation">Cancellation / Refund</option>
                                                <option value="itinerary">Custom Itinerary</option>
                                                <option value="partnership">Partnership</option>
                                                <option value="other">Other</option>
                                            </select>
                                        </div>
                                    </div>

                                    {/* Message */}
                                    <div>
                                        <label className="block text-sm font-medium text-foreground mb-1.5">
                                            Message <span className="text-primary">*</span>
                                        </label>
                                        <textarea
                                            name="message"
                                            required
                                            value={form.message}
                                            onChange={handleChange}
                                            rows={5}
                                            placeholder="Tell us how we can help you…"
                                            className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition resize-none"
                                        />
                                    </div>

                                    {/* Submit */}
                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity disabled:opacity-60"
                                    >
                                        {loading ? (
                                            <>
                                                <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                                                Sending…
                                            </>
                                        ) : (
                                            <>
                                                <Send className="w-4 h-4" />
                                                Send Message
                                            </>
                                        )}
                                    </button>
                                </form>
                            )}
                        </div>

                        {/* ─ Map + Social ─ */}
                        <div className="reveal reveal-right flex flex-col gap-8">
                            {/* Embedded map placeholder (uses Google Maps embed) */}
                            <div className="rounded-2xl overflow-hidden border border-border shadow-sm h-72 bg-muted">
                                <iframe
                                    title="Travel Villa Office Location"
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.6246808050507!2d77.6408!3d12.9784!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU4JzQyLjMiTiA3N8KwMzgnMjguOSJF!5e0!3m2!1sen!2sin!4v1600000000000!5m2!1sen!2sin"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                />
                            </div>

                            {/* FAQ quick links */}
                            <div className="glow-hover bg-card border border-border rounded-2xl p-6">
                                <h3 className="font-display text-lg font-bold text-foreground mb-4">
                                    Frequently Asked Questions
                                </h3>
                                <ul className="space-y-3">
                                    {[
                                        "How do I cancel or modify a booking?",
                                        "Do you offer group travel packages?",
                                        "Is there a loyalty rewards programme?",
                                        "Can I customise my stay itinerary?",
                                    ].map((q) => (
                                        <li key={q}>
                                            <button className="text-sm text-left text-muted-foreground hover:text-primary transition-colors flex items-start gap-2">
                                                <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                                                {q}
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Social Media */}
                            <div className="glow-hover bg-card border border-border rounded-2xl p-6">
                                <h3 className="font-display text-lg font-bold text-foreground mb-2">
                                    Follow Us
                                </h3>
                                <p className="text-muted-foreground text-sm mb-4">
                                    Stay inspired with travel stories and exclusive deals.
                                </p>
                                <div className="flex items-center gap-4">
                                    {socials.map(({ icon: Icon, label, href, color }) => (
                                        <a
                                            key={label}
                                            href={href}
                                            aria-label={label}
                                            className={`w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground ${color} transition-colors`}
                                        >
                                            <Icon className="w-5 h-5" />
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default ContactUs;
