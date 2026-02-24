import { Shield, Headphones, CreditCard, Globe } from "lucide-react";

const features = [
  { icon: Shield, title: "Best Price Guarantee", desc: "We match or beat any competitor's price." },
  { icon: Headphones, title: "24/7 Support", desc: "Round-the-clock assistance wherever you are." },
  { icon: CreditCard, title: "Flexible Booking", desc: "Free cancellation on most reservations." },
  { icon: Globe, title: "500+ Destinations", desc: "Curated properties across the globe." },
];

const WhyChooseUs = () => (
  <section className="py-20 bg-muted">
    <div className="container mx-auto px-4">
      <div className="text-center mb-14">
        <p className="text-primary text-sm font-medium tracking-[0.2em] uppercase mb-2">Our Promise</p>
        <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">Why Travel Villa</h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((f) => (
          <div key={f.title} className="text-center group">
            <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
              <f.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
            </div>
            <h3 className="font-display text-lg font-semibold text-foreground mb-2">{f.title}</h3>
            <p className="text-muted-foreground text-sm">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default WhyChooseUs;
