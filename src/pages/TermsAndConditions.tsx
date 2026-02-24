import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { FileText, ChevronRight, ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const sections = [
    { id: "acceptance", title: "Acceptance of Terms" },
    { id: "services", title: "Our Services" },
    { id: "bookings", title: "Bookings & Payments" },
    { id: "pricing", title: "Pricing & Taxes" },
    { id: "user-conduct", title: "User Conduct" },
    { id: "ip", title: "Intellectual Property" },
    { id: "disclaimers", title: "Disclaimers" },
    { id: "liability", title: "Limitation of Liability" },
    { id: "indemnity", title: "Indemnification" },
    { id: "governing", title: "Governing Law" },
    { id: "changes", title: "Changes to Terms" },
    { id: "contact", title: "Contact Us" },
];

const TermsAndConditions = () => {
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
                    style={{ backgroundImage: "radial-gradient(circle at 80% 50%, hsl(187 62% 43%) 0%, transparent 60%)" }} />
                <div className="container mx-auto px-6 py-16 md:py-24 relative z-10">
                    <div className="flex items-center gap-3 text-primary mb-4 animate-fade-in-down">
                        <FileText className="w-5 h-5" />
                        <span className="text-sm font-medium tracking-widest uppercase">Legal</span>
                    </div>
                    <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-4 animate-fade-in-up delay-100">
                        Terms & Conditions
                    </h1>
                    <p className="text-white/60 text-sm animate-fade-in-up delay-200">
                        Last updated: 23 February 2026 &nbsp;·&nbsp; Please read carefully before using our services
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

                        <div id="acceptance" className="reveal">
                            <h2 className="text-2xl font-display font-bold text-foreground mb-4">Acceptance of Terms</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                By accessing or using the Travel Villa website (<strong className="text-foreground">travelvilla.in</strong>) or any of our services, you agree to be bound by these Terms & Conditions, along with our Privacy Policy and Cancellation Policy. If you do not agree to all of these terms, please refrain from using our platform.
                            </p>
                            <p className="text-muted-foreground leading-relaxed mt-3">
                                These terms apply to all visitors, users, and customers. By making a booking, you confirm that you are at least 18 years old and legally capable of entering into binding contracts.
                            </p>
                        </div>

                        <div id="services" className="reveal">
                            <h2 className="text-2xl font-display font-bold text-foreground mb-4">Our Services</h2>
                            <p className="text-muted-foreground leading-relaxed mb-3">
                                Travel Villa acts as an intermediary platform connecting travellers with curated luxury hotels and properties across India. We:
                            </p>
                            <ul className="space-y-2">
                                {[
                                    "Facilitate hotel bookings on behalf of property partners",
                                    "Provide travel information, recommendations, and itinerary assistance",
                                    "Process payments on behalf of participating hotels",
                                    "Offer customer support before, during, and after your stay",
                                ].map((item) => (
                                    <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                                        <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-2" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                            <p className="text-muted-foreground leading-relaxed mt-4">
                                Travel Villa is not the hotel or service provider itself. The accommodation and associated services are provided by the respective property partners.
                            </p>
                        </div>

                        <div id="bookings" className="reveal">
                            <h2 className="text-2xl font-display font-bold text-foreground mb-4">Bookings & Payments</h2>
                            <ul className="space-y-3">
                                {[
                                    "All bookings are subject to availability and confirmation by the property partner.",
                                    "A booking is confirmed only upon receipt of a confirmation email from Travel Villa.",
                                    "Full or partial payment may be required at the time of booking, depending on the property's policy.",
                                    "Payments are processed securely through our payment gateway partners. We do not store card details.",
                                    "All prices are quoted in Indian Rupees (INR) unless stated otherwise.",
                                    "Booking confirmation emails are sent to the email address provided at checkout.",
                                ].map((item) => (
                                    <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                                        <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-2" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div id="pricing" className="reveal">
                            <h2 className="text-2xl font-display font-bold text-foreground mb-4">Pricing & Taxes</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                All displayed prices are per room per night unless stated otherwise. Prices are subject to change without notice until a booking is confirmed. Applicable taxes (GST at prevailing rates) and service charges will be displayed at checkout. Some hotels may charge additional local taxes or resort fees directly at the property.
                            </p>
                        </div>

                        <div id="user-conduct" className="reveal">
                            <h2 className="text-2xl font-display font-bold text-foreground mb-4">User Conduct</h2>
                            <p className="text-muted-foreground leading-relaxed mb-3">You agree not to:</p>
                            <ul className="space-y-2">
                                {[
                                    "Use the platform for any unlawful or fraudulent purpose",
                                    "Make speculative, false, or fraudulent bookings",
                                    "Attempt to gain unauthorised access to any part of our systems",
                                    "Reproduce, duplicate, or exploit any content from this site without permission",
                                    "Submit false reviews or misrepresentative information",
                                ].map((item) => (
                                    <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                                        <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-2" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                            <p className="text-muted-foreground leading-relaxed mt-4">
                                We reserve the right to cancel bookings and terminate access for users who violate these terms without any refund obligation.
                            </p>
                        </div>

                        <div id="ip" className="reveal">
                            <h2 className="text-2xl font-display font-bold text-foreground mb-4">Intellectual Property</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                All content on this website — including text, images, logos, graphics, and software — is the property of Travel Villa or its licensors and is protected by applicable copyright and trademark laws. You may not reproduce, distribute, or create derivative works from our content without prior written permission.
                            </p>
                        </div>

                        <div id="disclaimers" className="reveal">
                            <h2 className="text-2xl font-display font-bold text-foreground mb-4">Disclaimers</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                Our platform is provided on an "as is" and "as available" basis. While we strive for accuracy, we do not warrant that information on the site is complete, reliable, or error-free. Hotel descriptions, images, and amenity listings are provided by property partners and may vary. Travel Villa is not responsible for any discrepancies between listed information and actual property conditions.
                            </p>
                        </div>

                        <div id="liability" className="reveal">
                            <h2 className="text-2xl font-display font-bold text-foreground mb-4">Limitation of Liability</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                To the maximum extent permitted by law, Travel Villa shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of our platform or services, including but not limited to loss of profits, data, or goodwill. Our total liability to you for any claim related to a booking shall not exceed the amount paid for that booking.
                            </p>
                        </div>

                        <div id="indemnity" className="reveal">
                            <h2 className="text-2xl font-display font-bold text-foreground mb-4">Indemnification</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                You agree to indemnify, defend, and hold harmless Travel Villa, its directors, employees, and agents from and against any claims, liabilities, damages, losses, and expenses arising out of your violation of these Terms or your use of our services.
                            </p>
                        </div>

                        <div id="governing" className="reveal">
                            <h2 className="text-2xl font-display font-bold text-foreground mb-4">Governing Law</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                These Terms shall be governed by and construed in accordance with the laws of India. Any disputes arising under these Terms shall be subject to the exclusive jurisdiction of the courts in Bengaluru, Karnataka, India.
                            </p>
                        </div>

                        <div id="changes" className="reveal">
                            <h2 className="text-2xl font-display font-bold text-foreground mb-4">Changes to Terms</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                We reserve the right to modify these Terms at any time. Updated terms will be posted on this page with a revised "Last updated" date. Your continued use of the platform after changes are posted constitutes acceptance of the revised Terms.
                            </p>
                        </div>

                        <div id="contact" className="reveal">
                            <h2 className="text-2xl font-display font-bold text-foreground mb-4">Contact Us</h2>
                            <p className="text-muted-foreground leading-relaxed mb-4">
                                For questions about these Terms & Conditions:
                            </p>
                            <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 text-sm text-muted-foreground space-y-1">
                                <p><strong className="text-foreground">Travel Villa — Legal Team</strong></p>
                                <p>12 MG Road, Indiranagar, Bengaluru – 560038</p>
                                <p>Email: <a href="mailto:legal@travelvilla.in" className="text-primary hover:underline">legal@travelvilla.in</a></p>
                                <p>Phone: <a href="tel:+919876543210" className="text-primary hover:underline">+91 98765 43210</a></p>
                            </div>
                        </div>

                    </article>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default TermsAndConditions;
