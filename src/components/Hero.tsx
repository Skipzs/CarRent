import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Calendar, MapPin, Search } from "lucide-react";
import heroImage from "@/assets/hero-car.jpg";

interface HeroProps {
  onSearch: (location: string, pickupDate: string, returnDate: string) => void;
}

const Hero = ({ onSearch }: HeroProps) => {
  const navigate = useNavigate();
  const [location, setLocation] = useState("");
  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");

  const handleSearch = () => {
    onSearch(location, pickupDate, returnDate);
    const element = document.getElementById("featured-cars");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Luxury car on scenic highway"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/60" />
      </div>

      {/* Content */}
      <div className="container relative z-10 px-4 py-20">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-foreground">
            Your Perfect Ride
            <span className="block text-primary mt-2">Awaits</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-xl">
            Discover premium vehicles for every journey. Easy booking, flexible plans, and unforgettable experiences.
          </p>

          {/* Search Widget */}
          <div className="bg-card rounded-xl p-6 shadow-2xl border border-border">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div className="flex items-center gap-3 bg-secondary/50 rounded-lg px-4 py-3">
                <MapPin className="text-primary h-5 w-5" />
                <Input
                  placeholder="Location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0"
                />
              </div>
              <div className="flex items-center gap-3 bg-secondary/50 rounded-lg px-4 py-3">
                <Calendar className="text-primary h-5 w-5" />
                <Input
                  type="date"
                  placeholder="Pick-up date"
                  value={pickupDate}
                  onChange={(e) => setPickupDate(e.target.value)}
                  min={new Date().toISOString().split("T")[0]}
                  className="border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0"
                />
              </div>
              <div className="flex items-center gap-3 bg-secondary/50 rounded-lg px-4 py-3">
                <Calendar className="text-primary h-5 w-5" />
                <Input
                  type="date"
                  placeholder="Return date"
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  min={pickupDate || new Date().toISOString().split("T")[0]}
                  className="border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0"
                />
              </div>
            </div>
            <Button variant="hero" size="lg" className="w-full" onClick={handleSearch}>
              <Search className="mr-2 h-5 w-5" />
              Search Vehicles
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
