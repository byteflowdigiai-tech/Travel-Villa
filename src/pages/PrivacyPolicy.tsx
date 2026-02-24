import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Shield, ChevronRight, ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const sections = [
    { id: "overview", title: "Overview" },
    { id: "collection", title: "Information We Collect" },
    { id: "use", title: "How We Use Your Information" },
    { id: "sharing", title: "Sharing of Information" },
    { id: "cookies", title: "Cookies & Tracking" },
    { id: "security", title: "Data Security" },
    { id: "rights", title: "Your Rights" },
    { id: "retention", title: "Data Retention" },
    { id: "third-party", title: "Third-Party Links" },
    { id: "children", title: "Children's Privacy" },
    { id: "changes", title: "Changes to This Policy" },
    { id: "contact", title: "Contact Us" },
];

const PrivacyPolicy = () => {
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

    const scrollTo = (id: string) => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    return (
        <div ref={pageRef} className="min-h-screen bg-background">
            <Navbar />

            {/* Hero */}
            <section className="relative pt-16 bg-foreground overflow-hidden">
                <div className="absolute inset-0 opacity-10"
                    style={{ backgroundImage: "radial-gradient(circle at 20% 50%, hsl(187 62% 43%) 0%, transparent 60%)" }} />
                <div className="container mx-auto px-6 py-16 md:py-24 relative z-10">
                    <div className="flex items-center gap-3 text-primary mb-4 animate-fade-in-down">
                        <Shield className="w-5 h-5" />
                        <span className="text-sm font-medium tracking-widest uppercase">Legal</span>
                    </div>
                    <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-4 animate-fade-in-up delay-100">
                        Privacy Policy
                    </h1>
                    <p className="text-white/60 text-sm animate-fade-in-up delay-200">
                        Last updated: 23 February 2026 &nbsp;·&nbsp; Effective immediately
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
                            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4">
                                Contents
                            </p>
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
                    <article className="flex-1 prose-style max-w-3xl space-y-12">

                        <div id="overview" className="reveal">
                            <h2 className="text-2xl font-display font-bold text-foreground mb-4">Overview</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                Travel Villa ("we", "us", or "our") is committed to protecting your personal information and your right to privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website <strong className="text-foreground">travelvilla.in</strong> or make a booking through our platform.
                            </p>
                            <p className="text-muted-foreground leading-relaxed mt-3">
                                Please read this policy carefully. If you disagree with its terms, please discontinue use of our site.
                            </p>
                        </div>

                        <div id="collection" className="reveal">
                            <h2 className="text-2xl font-display font-bold text-foreground mb-4">Information We Collect</h2>
                            <p className="text-muted-foreground leading-relaxed mb-3">We collect information you provide directly, including:</p>
                            <ul className="space-y-2">
                                {[
                                    "Full name, email address, phone number, and billing address",
                                    "Payment details (processed securely via our payment gateway — we never store card numbers)",
                                    "Travel preferences, dates, and guest counts",
                                    "Government-issued ID details required for hotel check-in",
                                    "Communications you send us via email or the contact form",
                                ].map((item) => (
                                    <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                                        <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-2" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                            <p className="text-muted-foreground leading-relaxed mt-4">
                                We also automatically collect technical data such as IP address, browser type, device identifiers, pages visited, and time spent on site.
                            </p>
                        </div>

                        <div id="use" className="reveal">
                            <h2 className="text-2xl font-display font-bold text-foreground mb-4">How We Use Your Information</h2>
                            <ul className="space-y-2">
                                {[
                                    "Process and confirm bookings, and send related transactional emails",
                                    "Provide customer support and respond to enquiries",
                                    "Send promotional offers and newsletters (with your consent)",
                                    "Improve our website, services, and personalise your experience",
                                    "Prevent fraud, enforce our terms, and comply with legal obligations",
                                    "Conduct analytics to understand how our platform is used",
                                ].map((item) => (
                                    <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                                        <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-2" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div id="sharing" className="reveal">
                            <h2 className="text-2xl font-display font-bold text-foreground mb-4">Sharing of Information</h2>
                            <p className="text-muted-foreground leading-relaxed mb-3">
                                We do <strong className="text-foreground">not</strong> sell your personal data. We may share it with:
                            </p>
                            <ul className="space-y-2">
                                {[
                                    "Hotels and property partners — to fulfil your confirmed booking",
                                    "Payment processors (e.g., Razorpay, Stripe) — for secure transactions",
                                    "Analytics and marketing tools (e.g., Google Analytics) — under data processing agreements",
                                    "Law enforcement or regulatory authorities — when required by law",
                                ].map((item) => (
                                    <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                                        <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-2" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div id="cookies" className="reveal">
                            <h2 className="text-2xl font-display font-bold text-foreground mb-4">Cookies & Tracking</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                We use cookies and similar tracking technologies to enhance your browsing experience, analyse site traffic, and personalise content. You can control cookie preferences through your browser settings. Disabling cookies may affect some functionality of the site.
                            </p>
                            <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
                                {[
                                    { type: "Essential", desc: "Required for the site to function. Cannot be disabled." },
                                    { type: "Analytics", desc: "Help us understand how visitors use our site." },
                                    { type: "Marketing", desc: "Used to show relevant ads on third-party platforms." },
                                ].map(({ type, desc }) => (
                                    <div key={type} className="glow-hover-sm bg-muted/50 border border-border rounded-xl p-4">
                                        <p className="text-sm font-semibold text-foreground mb-1">{type}</p>
                                        <p className="text-xs text-muted-foreground">{desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div id="security" className="reveal">
                            <h2 className="text-2xl font-display font-bold text-foreground mb-4">Data Security</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                We implement industry-standard security measures including SSL/TLS encryption, secure data storage, and access controls to protect your information. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.
                            </p>
                        </div>

                        <div id="rights" className="reveal">
                            <h2 className="text-2xl font-display font-bold text-foreground mb-4">Your Rights</h2>
                            <p className="text-muted-foreground leading-relaxed mb-3">Under applicable data protection laws, you have the right to:</p>
                            <ul className="space-y-2">
                                {[
                                    "Access the personal data we hold about you",
                                    "Request correction of inaccurate or incomplete data",
                                    "Request deletion of your personal data (right to be forgotten)",
                                    "Object to processing of your data for marketing purposes",
                                    "Withdraw consent at any time where processing is based on consent",
                                    "Lodge a complaint with a data protection authority",
                                ].map((item) => (
                                    <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                                        <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-2" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                            <p className="text-muted-foreground mt-4 text-sm">
                                To exercise any of these rights, email us at <a href="mailto:privacy@travelvilla.in" className="text-primary hover:underline">privacy@travelvilla.in</a>.
                            </p>
                        </div>

                        <div id="retention" className="reveal">
                            <h2 className="text-2xl font-display font-bold text-foreground mb-4">Data Retention</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                We retain your personal data only as long as necessary to fulfil the purposes outlined in this policy, or as required by law. Booking records are kept for a minimum of 7 years for tax and legal compliance. You may request earlier deletion of non-essential data.
                            </p>
                        </div>

                        <div id="third-party" className="reveal">
                            <h2 className="text-2xl font-display font-bold text-foreground mb-4">Third-Party Links</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                Our website may contain links to third-party websites (e.g., hotel websites, travel blogs). We are not responsible for the privacy practices of these sites. We encourage you to review their privacy policies before sharing any personal information.
                            </p>
                        </div>

                        <div id="children" className="reveal">
                            <h2 className="text-2xl font-display font-bold text-foreground mb-4">Children's Privacy</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                Our services are not directed to individuals under the age of 18. We do not knowingly collect personal information from children. If you believe we have inadvertently collected such information, please contact us immediately and we will delete it.
                            </p>
                        </div>

                        <div id="changes" className="reveal">
                            <h2 className="text-2xl font-display font-bold text-foreground mb-4">Changes to This Policy</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                We may update this Privacy Policy from time to time. The "Last updated" date at the top of this page will reflect any changes. We encourage you to review this policy periodically. Continued use of the site after changes are posted constitutes your acceptance of the updated policy.
                            </p>
                        </div>

                        <div id="contact" className="reveal">
                            <h2 className="text-2xl font-display font-bold text-foreground mb-4">Contact Us</h2>
                            <p className="text-muted-foreground leading-relaxed mb-4">
                                If you have questions or concerns about this Privacy Policy, please reach out:
                            </p>
                            <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 text-sm text-muted-foreground space-y-1">
                                <p><strong className="text-foreground">Travel Villa</strong></p>
                                <p>12 MG Road, Indiranagar, Bengaluru – 560038</p>
                                <p>Email: <a href="mailto:privacy@travelvilla.in" className="text-primary hover:underline">privacy@travelvilla.in</a></p>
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

export default PrivacyPolicy;
