import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getCarImage } from "@/lib/carImages";
import { Users, Gauge, Fuel, Star, MapPin } from "lucide-react";

interface Car {
  id: string;
  name: string;
  category: string;
  image_url: string | null;
  price_per_day: number;
  rating: number;
  passengers: number;
  transmission: string;
  fuel_type: string;
  location: string;
}

interface FeaturedCarsProps {
  searchLocation?: string;
  pickupDate?: string;
  returnDate?: string;
}

const FeaturedCars = ({ searchLocation, pickupDate, returnDate }: FeaturedCarsProps) => {
  const navigate = useNavigate();
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCars();
  }, [searchLocation, pickupDate, returnDate]);

  const fetchCars = async () => {
    try {
      setLoading(true);
      let query = supabase.from("cars").select("*");

      // Filter by location if provided
      if (searchLocation && searchLocation.trim()) {
        query = query.ilike("location", `%${searchLocation}%`);
      }

      const { data: carsData, error: carsError } = await query;
      if (carsError) throw carsError;

      let availableCars = carsData || [];

      // Filter out cars that are booked during the selected dates
      if (pickupDate && returnDate) {
        const { data: bookings, error: bookingsError } = await supabase
          .from("bookings")
          .select("car_id")
          .or(`and(pickup_date.lte.${returnDate},return_date.gte.${pickupDate})`);

        if (bookingsError) throw bookingsError;

        const bookedCarIds = new Set(bookings?.map((b) => b.car_id) || []);
        availableCars = availableCars.filter((car) => !bookedCarIds.has(car.id));
      }

      setCars(availableCars.slice(0, 4));
    } catch (error) {
      console.error("Error fetching cars:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section id="featured-cars" className="py-20 bg-secondary/30">
        <div className="container px-4">
          <div className="text-center">
            <p className="text-muted-foreground">Loading vehicles...</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="featured-cars" className="py-20 bg-secondary/30">
      <div className="container px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-foreground">Featured Vehicles</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Browse our premium collection of carefully maintained vehicles
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cars.map((car) => (
            <Card
              key={car.id}
              className="overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-2 border-border cursor-pointer"
              onClick={() => navigate(`/car/${car.id}`)}
            >
              <div className="relative overflow-hidden aspect-[4/3]">
                <img
                  src={getCarImage(car)}
                  alt={car.name}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-background/95 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1">
                  <Star className="h-4 w-4 fill-accent text-accent" />
                  <span className="text-sm font-semibold">{car.rating}</span>
                </div>
                <div className="absolute bottom-4 left-4 bg-background/95 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1">
                  <MapPin className="h-3 w-3 text-primary" />
                  <span className="text-xs font-medium">{car.location}</span>
                </div>
              </div>

              <div className="p-5">
                <div className="mb-3">
                  <p className="text-sm text-muted-foreground mb-1">{car.category}</p>
                  <h3 className="text-xl font-bold text-foreground">{car.name}</h3>
                </div>

                <div className="grid grid-cols-3 gap-2 mb-4 py-3 border-y border-border">
                  <div className="flex flex-col items-center">
                    <Users className="h-4 w-4 text-primary mb-1" />
                    <span className="text-xs text-muted-foreground">{car.passengers}</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <Gauge className="h-4 w-4 text-primary mb-1" />
                    <span className="text-xs text-muted-foreground">{car.transmission}</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <Fuel className="h-4 w-4 text-primary mb-1" />
                    <span className="text-xs text-muted-foreground">{car.fuel_type}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="text-2xl font-bold text-primary">${Number(car.price_per_day).toFixed(0)}</span>
                    <span className="text-muted-foreground text-sm">/day</span>
                  </div>
                </div>

                <Button variant="default" className="w-full">
                  View Details
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCars;
