import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { RefreshCcw, ChevronRight, ArrowLeft, AlertCircle, CheckCircle2, XCircle, Clock } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const sections = [
    { id: "overview", title: "Overview" },
    { id: "standard", title: "Standard Cancellation" },
    { id: "refund-table", title: "Refund Schedule" },
    { id: "non-refundable", title: "Non-Refundable Bookings" },
    { id: "modifications", title: "Booking Modifications" },
    { id: "no-show", title: "No-Shows" },
    { id: "force-majeure", title: "Force Majeure" },
    { id: "process", title: "How to Cancel" },
    { id: "processing-time", title: "Refund Processing Time" },
    { id: "contact", title: "Contact Us" },
];

const refundTiers = [
    { period: "30+ days before check-in", refund: "100%", color: "text-emerald-600 dark:text-emerald-400", icon: CheckCircle2, bg: "bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800" },
    { period: "15–29 days before check-in", refund: "75%", color: "text-blue-600 dark:text-blue-400", icon: CheckCircle2, bg: "bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-800" },
    { period: "7–14 days before check-in", refund: "50%", color: "text-amber-600 dark:text-amber-400", icon: AlertCircle, bg: "bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800" },
    { period: "3–6 days before check-in", refund: "25%", color: "text-orange-600 dark:text-orange-400", icon: AlertCircle, bg: "bg-orange-50 dark:bg-orange-950/30 border-orange-200 dark:border-orange-800" },
    { period: "Less than 3 days / No-show", refund: "0%", color: "text-red-600 dark:text-red-400", icon: XCircle, bg: "bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-800" },
];

const steps = [
    { step: "01", title: "Log in & find booking", desc: "Go to My Bookings in your account or locate your confirmation email." },
    { step: "02", title: "Request cancellation", desc: "Click \"Cancel Booking\" or email us at cancellations@travelvilla.in." },
    { step: "03", title: "Receive confirmation", desc: "We'll send a cancellation confirmation email within 2 hours." },
    { step: "04", title: "Refund initiated", desc: "Eligible refunds are initiated within 3–5 business days of confirmation." },
];

const CancellationPolicy = () => {
    const pageRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        window.scrollTo(0, 0);
        const els = pageRef.current?.querySelectorAll<HTMLElement>(".reveal");
        if (!els) return;
        const obs = new IntersectionObserver(
            (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("revealed"); obs.unobserve(e.target); } }),
            { threshold: 0.08 }
        );
        els.forEach((el) => obs.observe(el));
        return () => obs.disconnect();
    }, []);

    const scrollTo = (id: string) =>
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

    return (
        <div ref={pageRef} className="min-h-screen bg-background">
            <Navbar />

            {/* Hero */}
            <section className="relative pt-16 bg-foreground overflow-hidden">
                <div className="absolute inset-0 opacity-10"
                    style={{ backgroundImage: "radial-gradient(circle at 50% 50%, hsl(187 62% 43%) 0%, transparent 60%)" }} />
                <div className="container mx-auto px-6 py-16 md:py-24 relative z-10">
                    <div className="flex items-center gap-3 text-primary mb-4 animate-fade-in-down">
                        <RefreshCcw className="w-5 h-5" />
                        <span className="text-sm font-medium tracking-widest uppercase">Legal</span>
                    </div>
                    <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-4 animate-fade-in-up delay-100">
                        Cancellation Policy
                    </h1>
                    <p className="text-white/60 text-sm animate-fade-in-up delay-200">
                        Last updated: 23 February 2026 &nbsp;·&nbsp; Fair, transparent, and traveller-friendly
                    </p>
                </div>
                <div className="absolute bottom-0 inset-x-0 h-12 bg-gradient-to-t from-background to-transparent" />
            </section>

            {/* Body */}
            <div className="container mx-auto px-6 py-16">
                <div className="flex flex-col lg:flex-row gap-12 items-start">

                    {/* Sidebar ToC */}
                    <aside className="lg:sticky lg:top-24 w-full lg:w-64 shrink-0 reveal reveal-left">
                        <div className="glow-hover bg-muted/50 border border-border rounded-2xl p-5">
                            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4">Contents</p>
                            <nav className="flex flex-col gap-1">
                                {sections.map(({ id, title }) => (
                                    <button
                                        key={id}
                                        onClick={() => scrollTo(id)}
                                        className="flex items-center gap-2 text-sm text-foreground/70 hover:text-primary hover:translate-x-1 transition-all duration-200 text-left py-1"
                                    >
                                        <ChevronRight className="w-3.5 h-3.5 shrink-0 text-primary/60" />
                                        {title}
                                    </button>
                                ))}
                            </nav>
                        </div>
                        <Link to="/" className="flex items-center gap-2 mt-4 text-sm text-muted-foreground hover:text-primary transition-colors">
                            <ArrowLeft className="w-4 h-4" /> Back to Home
                        </Link>
                    </aside>

                    {/* Content */}
                    <article className="flex-1 max-w-3xl space-y-12">

                        <div id="overview" className="reveal">
                            <h2 className="text-2xl font-display font-bold text-foreground mb-4">Overview</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                We understand that plans change. Travel Villa's cancellation policy is designed to be fair to both our guests and our hotel partners. Cancellation terms may vary by property and rate type — always check the specific terms displayed during checkout before confirming your booking.
                            </p>
                            <div className="mt-4 flex items-start gap-3 bg-primary/5 border border-primary/20 rounded-xl p-4">
                                <AlertCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                                <p className="text-sm text-muted-foreground">
                                    <strong className="text-foreground">Important:</strong> The cancellation window is always calculated based on the property's local check-in time (typically 14:00 IST), not the time of your cancellation request.
                                </p>
                            </div>
                        </div>

                        <div id="standard" className="reveal">
                            <h2 className="text-2xl font-display font-bold text-foreground mb-4">Standard Cancellation</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                For most bookings on our platform, the following standard cancellation policy applies unless the property has specified different terms at checkout:
                            </p>
                            <ul className="mt-4 space-y-2">
                                {[
                                    "Cancellations must be submitted in writing via email or through your booking account.",
                                    "The cancellation date is the date Travel Villa receives the written request.",
                                    "Refunds will be credited to the original payment method only.",
                                    "Original platform convenience fees (if any) are non-refundable regardless of cancellation timing.",
                                ].map((item) => (
                                    <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                                        <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-2" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div id="refund-table" className="reveal">
                            <h2 className="text-2xl font-display font-bold text-foreground mb-4">Refund Schedule</h2>
                            <p className="text-muted-foreground leading-relaxed mb-6">
                                The following refund schedule applies to standard (refundable) bookings:
                            </p>
                            <div className="space-y-3">
                                {refundTiers.map(({ period, refund, color, icon: Icon, bg }) => (
                                    <div
                                        key={period}
                                        className={`glow-hover-sm flex items-center justify-between border rounded-xl px-5 py-4 ${bg}`}
                                    >
                                        <div className="flex items-center gap-3">
                                            <Icon className={`w-5 h-5 ${color} shrink-0`} />
                                            <span className="text-sm text-foreground font-medium">{period}</span>
                                        </div>
                                        <span className={`text-lg font-bold font-display ${color}`}>{refund} refund</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div id="non-refundable" className="reveal">
                            <h2 className="text-2xl font-display font-bold text-foreground mb-4">Non-Refundable Bookings</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                Some rates (typically discounted or promotional rates) are marked as <strong className="text-foreground">Non-Refundable</strong> at the time of booking. These bookings:
                            </p>
                            <ul className="mt-4 space-y-2">
                                {[
                                    "Cannot be cancelled for a refund under any circumstances.",
                                    "Cannot be modified (dates, guest count, or room type).",
                                    "Will be clearly labelled \"Non-Refundable\" on the booking summary page before payment.",
                                    "Are not eligible for credit notes or future booking transfers.",
                                ].map((item) => (
                                    <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                                        <XCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                            <p className="text-muted-foreground leading-relaxed mt-4 text-sm">
                                We strongly recommend purchasing travel insurance to protect non-refundable bookings against unforeseen circumstances.
                            </p>
                        </div>

                        <div id="modifications" className="reveal">
                            <h2 className="text-2xl font-display font-bold text-foreground mb-4">Booking Modifications</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                Date changes, room type upgrades, or other modifications are subject to availability and the property's policy. Modification requests must be made at least <strong className="text-foreground">7 days before check-in</strong>. Any price difference resulting from a modification (higher or lower rate) will be charged or refunded accordingly.
                            </p>
                            <p className="text-muted-foreground leading-relaxed mt-3">
                                To request a modification, contact us at <a href="mailto:bookings@travelvilla.in" className="text-primary hover:underline">bookings@travelvilla.in</a> with your booking reference.
                            </p>
                        </div>

                        <div id="no-show" className="reveal">
                            <h2 className="text-2xl font-display font-bold text-foreground mb-4">No-Shows</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                If you fail to arrive at the property on the confirmed check-in date without prior cancellation notice, it will be treated as a <strong className="text-foreground">No-Show</strong>. No-shows are not eligible for any refund. The full booking amount will be forfeited. Some properties may charge an additional no-show penalty directly.
                            </p>
                        </div>

                        <div id="force-majeure" className="reveal">
                            <h2 className="text-2xl font-display font-bold text-foreground mb-4">Force Majeure</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                In the event of extraordinary circumstances beyond reasonable control — including natural disasters, government-declared emergencies, war, pandemics, or severe travel restrictions — Travel Villa will work with hotel partners on a case-by-case basis to offer:
                            </p>
                            <ul className="mt-4 space-y-2">
                                {[
                                    "Full date rescheduling at no extra charge (subject to availability)",
                                    "Credit notes valid for 12 months",
                                    "Full or partial refunds at the property's discretion",
                                ].map((item) => (
                                    <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                            <p className="text-muted-foreground leading-relaxed mt-4 text-sm">
                                Supporting documentation (e.g., government advisory, medical certificate) may be required. Force majeure provisions do not apply to events that were publicly known at the time of booking.
                            </p>
                        </div>

                        <div id="process" className="reveal">
                            <h2 className="text-2xl font-display font-bold text-foreground mb-6">How to Cancel</h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {steps.map(({ step, title, desc }) => (
                                    <div key={step} className="glow-hover bg-muted/50 border border-border rounded-2xl p-5 hover:-translate-y-1 hover:shadow-md transition-all duration-300">
                                        <div className="flex items-center gap-3 mb-3">
                                            <span className="text-2xl font-display font-bold text-primary/30">{step}</span>
                                            <h3 className="text-sm font-semibold text-foreground">{title}</h3>
                                        </div>
                                        <p className="text-xs text-muted-foreground leading-relaxed">{desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div id="processing-time" className="reveal">
                            <h2 className="text-2xl font-display font-bold text-foreground mb-4">Refund Processing Time</h2>
                            <p className="text-muted-foreground leading-relaxed mb-4">
                                Once a cancellation is confirmed, refunds are processed as follows:
                            </p>
                            <div className="space-y-3">
                                {[
                                    { method: "Credit / Debit Card", days: "5–7 business days", icon: Clock },
                                    { method: "UPI / Net Banking", days: "3–5 business days", icon: Clock },
                                    { method: "Travel Villa Wallet", days: "Instant", icon: CheckCircle2 },
                                ].map(({ method, days, icon: Icon }) => (
                                    <div key={method} className="glow-hover-sm flex items-center justify-between border border-border rounded-xl px-5 py-4 bg-muted/30">
                                        <div className="flex items-center gap-3">
                                            <Icon className="w-4 h-4 text-primary shrink-0" />
                                            <span className="text-sm text-foreground font-medium">{method}</span>
                                        </div>
                                        <span className="text-sm text-muted-foreground">{days}</span>
                                    </div>
                                ))}
                            </div>
                            <p className="text-muted-foreground mt-4 text-sm">
                                Bank processing times may vary. Travel Villa is not responsible for delays caused by your bank or payment provider.
                            </p>
                        </div>

                        <div id="contact" className="reveal">
                            <h2 className="text-2xl font-display font-bold text-foreground mb-4">Contact Us</h2>
                            <p className="text-muted-foreground leading-relaxed mb-4">
                                For cancellation requests or any questions about our policy:
                            </p>
                            <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 text-sm text-muted-foreground space-y-1">
                                <p><strong className="text-foreground">Travel Villa — Bookings Team</strong></p>
                                <p>Email: <a href="mailto:cancellations@travelvilla.in" className="text-primary hover:underline">cancellations@travelvilla.in</a></p>
                                <p>Phone: <a href="tel:+919876543210" className="text-primary hover:underline">+91 98765 43210</a></p>
                                <p>Hours: Monday – Saturday, 9:00 AM – 7:00 PM IST</p>
                            </div>
                        </div>

                    </article>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default CancellationPolicy;
