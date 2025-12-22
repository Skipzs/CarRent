import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { getCarImage } from "@/lib/carImages";
import { toast } from "sonner";
import { ArrowLeft, Users, Gauge, Fuel, Star, Calendar, MapPin } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface Car {
  id: string;
  name: string;
  category: string;
  description: string;
  image_url: string | null;
  price_per_day: number;
  rating: number;
  passengers: number;
  transmission: string;
  fuel_type: string;
  available: boolean;
  location: string;
}

const CarDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [car, setCar] = useState<Car | null>(null);
  const [loading, setLoading] = useState(true);
  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (id) {
      fetchCar();
    }
  }, [id]);

  const fetchCar = async () => {
    try {
      const { data, error } = await supabase
        .from("cars")
        .select("*")
        .eq("id", id)
        .single();

      if (error) throw error;
      setCar(data);
    } catch (error) {
      console.error("Error fetching car:", error);
      toast.error("Failed to load car details");
    } finally {
      setLoading(false);
    }
  };

  const handleBooking = async () => {
    if (!user) {
      toast.error("Please sign in to book a car");
      navigate("/auth?mode=signup");
      return;
    }

    if (!pickupDate || !returnDate) {
      toast.error("Please select pickup and return dates");
      return;
    }

    const pickup = new Date(pickupDate);
    const returnD = new Date(returnDate);
    const days = Math.ceil((returnD.getTime() - pickup.getTime()) / (1000 * 60 * 60 * 24));

    if (days <= 0) {
      toast.error("Return date must be after pickup date");
      return;
    }

    if (pickup < new Date(new Date().setHours(0, 0, 0, 0))) {
      toast.error("Pickup date cannot be in the past");
      return;
    }

    try {
      // Check if car is already booked during this period
      const { data: existingBookings, error: checkError } = await supabase
        .from("bookings")
        .select("id")
        .eq("car_id", id)
        .or(`and(pickup_date.lte.${returnDate},return_date.gte.${pickupDate})`);

      if (checkError) throw checkError;

      if (existingBookings && existingBookings.length > 0) {
        toast.error("This car is already booked during the selected dates. Please choose different dates.");
        return;
      }

      const { error } = await supabase.from("bookings").insert({
        user_id: user.id,
        car_id: id,
        pickup_date: pickupDate,
        return_date: returnDate,
        total_price: car!.price_per_day * days,
        status: "confirmed",
      });

      if (error) throw error;
      toast.success("Booking confirmed! Check your dashboard for details.");
      navigate("/dashboard");
    } catch (error: any) {
      console.error("Booking error:", error);
      toast.error(error.message || "Failed to create booking");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg text-muted-foreground">Loading...</p>
      </div>
    );
  }

  if (!car) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg text-muted-foreground">Car not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container px-4 py-12">
        <Button variant="ghost" onClick={() => navigate("/")} className="mb-6">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to all cars
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <div className="aspect-[4/3] rounded-xl overflow-hidden mb-4">
              <img
                src={getCarImage(car)}
                alt={car.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center gap-4 mb-2">
              <span className="text-sm text-muted-foreground">{car.category}</span>
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-accent text-accent" />
                <span className="text-sm font-semibold">{car.rating}</span>
              </div>
              <div className="flex items-center gap-1 text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span className="text-sm">{car.location}</span>
              </div>
            </div>
            <h1 className="text-4xl font-bold mb-4">{car.name}</h1>
            <p className="text-muted-foreground mb-6">{car.description}</p>

            <div className="grid grid-cols-3 gap-4 mb-6 py-4 border-y border-border">
              <div className="text-center">
                <Users className="h-6 w-6 text-primary mx-auto mb-2" />
                <p className="text-sm font-medium">{car.passengers} Passengers</p>
              </div>
              <div className="text-center">
                <Gauge className="h-6 w-6 text-primary mx-auto mb-2" />
                <p className="text-sm font-medium">{car.transmission}</p>
              </div>
              <div className="text-center">
                <Fuel className="h-6 w-6 text-primary mx-auto mb-2" />
                <p className="text-sm font-medium">{car.fuel_type}</p>
              </div>
            </div>

            <Card className="p-6">
              <div className="mb-6">
                <span className="text-4xl font-bold text-primary">${car.price_per_day}</span>
                <span className="text-muted-foreground">/day</span>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Pickup Date</label>
                  <Input
                    type="date"
                    value={pickupDate}
                    onChange={(e) => setPickupDate(e.target.value)}
                    min={new Date().toISOString().split("T")[0]}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Return Date</label>
                  <Input
                    type="date"
                    value={returnDate}
                    onChange={(e) => setReturnDate(e.target.value)}
                    min={pickupDate || new Date().toISOString().split("T")[0]}
                  />
                </div>

                {pickupDate && returnDate && (
                  <div className="bg-secondary/50 p-4 rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">Total Cost</p>
                    <p className="text-2xl font-bold text-primary">
                      $
                      {(
                        car.price_per_day *
                        Math.ceil(
                          (new Date(returnDate).getTime() - new Date(pickupDate).getTime()) /
                          (1000 * 60 * 60 * 24)
                        )
                      ).toFixed(2)}
                    </p>
                  </div>
                )}

                <Button className="w-full" size="lg" onClick={handleBooking}>
                  <Calendar className="mr-2 h-5 w-5" />
                  Book Now
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default CarDetails;
