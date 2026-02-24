import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import { Star, MapPin, ArrowLeft, Users, Bed, Maximize, Check } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { hotels } from "@/data/hotels";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import type { Room } from "@/data/hotels";

const HotelDetail = () => {
  const { id } = useParams<{ id: string }>();
  const hotel = hotels.find((h) => h.id === id);
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");

  if (!hotel) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center flex-col gap-4 pt-20">
          <h1 className="text-2xl font-display font-bold text-foreground">Hotel not found</h1>
          <Link to="/destinations" className="text-primary hover:underline">← Back to Destinations</Link>
        </div>
        <Footer />
      </div>
    );
  }

  const handleBook = () => {
    if (!selectedRoom) {
      toast.error("Please select a room first.");
      return;
    }
    if (!checkIn || !checkOut) {
      toast.error("Please select check-in and check-out dates.");
      return;
    }
    toast.success(`Booking confirmed for ${selectedRoom.name}!`, {
      description: `${checkIn} → ${checkOut} · ${guests} guest(s)`,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Image */}
      <section className="pt-16">
        <div className="relative h-[50vh] md:h-[60vh] overflow-hidden">
          <img src={hotel.img} alt={hotel.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 hero-overlay" />
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12">
            <div className="container mx-auto">
              <Link to="/destinations" className="inline-flex items-center gap-1 text-sm text-primary-foreground/80 hover:text-primary-foreground mb-3 transition-colors">
                <ArrowLeft className="w-4 h-4" /> All Destinations
              </Link>
              <h1 className="text-3xl md:text-5xl font-display font-bold text-primary-foreground mb-2">{hotel.name}</h1>
              <div className="flex items-center gap-4 text-primary-foreground/80 text-sm">
                <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {hotel.location}, {hotel.country}</span>
                <span className="flex items-center gap-1"><Star className="w-4 h-4 fill-gold text-gold" /> {hotel.rating} ({hotel.reviews} reviews)</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Left: Details */}
          <div className="lg:col-span-2 space-y-10">
            {/* About */}
            <div>
              <h2 className="text-2xl font-display font-bold text-foreground mb-3">About This Property</h2>
              <p className="text-muted-foreground leading-relaxed">{hotel.description}</p>
            </div>

            {/* Amenities */}
            <div>
              <h2 className="text-2xl font-display font-bold text-foreground mb-4">Amenities</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {hotel.amenities.map((a) => (
                  <div key={a} className="flex items-center gap-2 text-sm text-foreground bg-secondary rounded-lg px-3 py-2.5">
                    <Check className="w-4 h-4 text-primary shrink-0" />
                    {a}
                  </div>
                ))}
              </div>
            </div>

            {/* Rooms */}
            <div>
              <h2 className="text-2xl font-display font-bold text-foreground mb-4">Available Rooms</h2>
              <div className="space-y-4">
                {hotel.rooms.map((room) => (
                  <div
                    key={room.id}
                    onClick={() => setSelectedRoom(room)}
                    className={`p-5 rounded-xl border-2 cursor-pointer transition-all ${selectedRoom?.id === room.id
                        ? "border-primary bg-primary/5 shadow-md"
                        : "border-border bg-card hover:border-primary/40"
                      }`}
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                      <div>
                        <h3 className="font-display text-lg font-semibold text-foreground">{room.name}</h3>
                        <div className="flex items-center gap-4 mt-1.5 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" /> {room.capacity} guests</span>
                          <span className="flex items-center gap-1"><Bed className="w-3.5 h-3.5" /> {room.beds}</span>
                          <span className="flex items-center gap-1"><Maximize className="w-3.5 h-3.5" /> {room.size}</span>
                        </div>
                        <div className="flex gap-2 mt-2 flex-wrap">
                          {room.amenities.map((a) => (
                            <span key={a} className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-full">{a}</span>
                          ))}
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-2xl font-bold text-foreground">Rs. {room.price}</p>
                        <p className="text-xs text-muted-foreground">per night</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Booking Sidebar */}
          <div>
            <div className="sticky top-20 bg-card border border-border rounded-xl p-6 shadow-sm space-y-5">
              <h3 className="font-display text-xl font-bold text-foreground">Book Your Stay</h3>

              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium text-foreground mb-1 block">Check-in</label>
                  <Input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1 block">Check-out</label>
                  <Input type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1 block">Guests</label>
                  <Input type="number" min="1" max="10" value={guests} onChange={(e) => setGuests(e.target.value)} />
                </div>
              </div>

              {selectedRoom && (
                <div className="bg-secondary rounded-lg p-3">
                  <p className="text-sm font-medium text-foreground">{selectedRoom.name}</p>
                  <p className="text-2xl font-bold text-primary mt-1">Rs. {selectedRoom.price}<span className="text-sm font-normal text-muted-foreground"> /night</span></p>
                </div>
              )}

              {!selectedRoom && (
                <p className="text-sm text-muted-foreground text-center">← Select a room to proceed</p>
              )}

              <Button onClick={handleBook} className="w-full" size="lg" disabled={!selectedRoom}>
                Reserve Now
              </Button>

              <p className="text-xs text-muted-foreground text-center">No payment required — confirm your reservation instantly</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HotelDetail;
