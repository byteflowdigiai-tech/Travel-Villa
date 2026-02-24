import logo from "@/assests/logo.png";
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter, Youtube } from "lucide-react";
import { Link } from "react-router-dom";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Destinations", href: "/destinations" },
  { label: "Hotels", href: "/hotels" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const destinationLinks = [
  { label: "Kerala", href: "/destination/kerala" },
  { label: "Rajasthan", href: "/destination/rajasthan" },
  { label: "Goa", href: "/destination/goa" },
  { label: "Andaman Islands", href: "/destination/andaman" },
  { label: "Himachal Pradesh", href: "/destination/himachal-pradesh" },
  { label: "Karnataka", href: "/destination/karnataka" },
  { label: "Uttarakhand", href: "/destination/uttarakhand" },
  { label: "Gujarat", href: "/destination/gujarat" },
];

const supportLinks = [
  { label: "FAQs", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Cancellation Policy", href: "/cancellation-policy" },
];

const socials = [
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Facebook, label: "Facebook", href: "#" },
  { icon: Twitter, label: "Twitter", href: "#" },
  { icon: Youtube, label: "YouTube", href: "#" },
];

const Footer = () => (
  <footer className="bg-foreground text-background/80 pt-16 pb-8">
    <div className="container mx-auto px-6">

      {/* ── Main grid: 5 equal columns on desktop ── */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10 mb-12">

        {/* Col 1 – Brand */}
        <div className="col-span-2 md:col-span-3 lg:col-span-1">
          <Link to="/">
            <div className="inline-block bg-white rounded-xl px-3 py-2 mb-4 hover:scale-105 transition-transform duration-200">
              <img src={logo} alt="Travel Villa" className="h-10 w-auto" />
            </div>
          </Link>
          <p className="text-sm leading-relaxed opacity-60 mb-6 max-w-[220px]">
            Luxury travel experiences across India's most stunning destinations.
          </p>
          <div className="flex items-center gap-3">
            {socials.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="w-8 h-8 rounded-full bg-background/10 hover:bg-primary flex items-center justify-center transition-colors"
              >
                <Icon className="w-4 h-4 text-background" />
              </a>
            ))}
          </div>
        </div>

        {/* Col 2 – Quick Links */}
        <div>
          <h4 className="font-semibold text-background text-xs uppercase tracking-widest mb-4">
            Quick Links
          </h4>
          <ul className="space-y-2.5">
            {quickLinks.map(({ label, href }) => (
              <li key={label}>
                <Link to={href} className="text-sm opacity-60 hover:opacity-100 hover:text-primary transition-all">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3 – Destinations */}
        <div>
          <h4 className="font-semibold text-background text-xs uppercase tracking-widest mb-4">
            Destinations
          </h4>
          <ul className="space-y-2.5">
            {destinationLinks.map(({ label, href }) => (
              <li key={label}>
                <Link to={href} className="text-sm opacity-60 hover:opacity-100 hover:text-primary transition-all">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 4 – Support */}
        <div>
          <h4 className="font-semibold text-background text-xs uppercase tracking-widest mb-4">
            Support
          </h4>
          <ul className="space-y-2.5">
            {supportLinks.map(({ label, href }) => (
              <li key={label}>
                <Link to={href} className="text-sm opacity-60 hover:opacity-100 hover:text-primary transition-all">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 5 – Contact */}
        <div>
          <h4 className="font-semibold text-background text-xs uppercase tracking-widest mb-4">
            Contact Us
          </h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2 opacity-70">
              <Phone className="w-4 h-4 text-primary shrink-0" />
              <a href="tel:+919876543210" className="hover:text-primary transition-colors">
                +91 98765 43210
              </a>
            </li>
            <li className="flex items-center gap-2 opacity-70">
              <Mail className="w-4 h-4 text-primary shrink-0" />
              <a href="mailto:hello@travelvilla.in" className="hover:text-primary transition-colors break-all">
                hello@travelvilla.in
              </a>
            </li>
            <li className="flex items-start gap-2 opacity-70">
              <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <span>12 MG Road, Indiranagar,<br />Bengaluru – 560038</span>
            </li>
          </ul>
        </div>

      </div>

      {/* ── Bottom bar ── */}
      <div className="border-t border-background/10 pt-6 text-center text-xs opacity-50">
        <p>© 2026 Travel Villa. All rights reserved.</p>
      </div>

    </div>
  </footer>
);

export default Footer;
