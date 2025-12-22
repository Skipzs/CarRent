import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { getCarImage } from "@/lib/carImages";
import { Users, Gauge, Fuel, Star, MapPin, Search } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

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

const Fleet = () => {
    const navigate = useNavigate();
    const [cars, setCars] = useState<Car[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [categoryFilter, setCategoryFilter] = useState("All");

    useEffect(() => {
        fetchCars();
    }, [searchTerm, categoryFilter]);

    const fetchCars = async () => {
        try {
            setLoading(true);
            let query = supabase.from("cars").select("*");

            if (searchTerm) {
                query = query.ilike("name", `%${searchTerm}%`);
            }

            if (categoryFilter !== "All") {
                query = query.eq("category", categoryFilter);
            }

            const { data, error } = await query;
            if (error) throw error;
            setCars(data || []);
        } catch (error) {
            console.error("Error fetching cars:", error);
        } finally {
            setLoading(false);
        }
    };

    const categories = ["All", "Luxury", "SUV", "Sports", "Sedan", "Electric"];

    return (
        <div className="min-h-screen bg-background">
            <Navbar />
            <div className="container px-4 py-12">
                <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4">
                    <div>
                        <h1 className="text-4xl font-bold mb-2">Our Fleet</h1>
                        <p className="text-muted-foreground">
                            Explore our complete collection of premium vehicles
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-4 items-center">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Search cars..."
                                className="pl-9 w-[250px]"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <div className="flex gap-2">
                            {categories.map((cat) => (
                                <Button
                                    key={cat}
                                    variant={categoryFilter === cat ? "default" : "outline"}
                                    onClick={() => setCategoryFilter(cat)}
                                    size="sm"
                                >
                                    {cat}
                                </Button>
                            ))}
                        </div>
                    </div>
                </div>

                {loading ? (
                    <div className="text-center py-20">
                        <p className="text-muted-foreground">Loading our fleet...</p>
                    </div>
                ) : cars.length === 0 ? (
                    <div className="text-center py-20 border rounded-lg bg-secondary/20">
                        <p className="text-xl font-semibold mb-2">No cars found</p>
                        <p className="text-muted-foreground">Try adjusting your search or filters</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {cars.map((car) => (
                            <Card
                                key={car.id}
                                className="overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-2 border-border cursor-pointer flex flex-col"
                                onClick={() => navigate(`/car/${car.id}`)}
                            >
                                <div className="relative overflow-hidden aspect-[4/3] group">
                                    <img
                                        src={getCarImage(car)}
                                        alt={car.name}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    <div className="absolute top-4 right-4 bg-background/95 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1">
                                        <Star className="h-4 w-4 fill-accent text-accent" />
                                        <span className="text-sm font-semibold">{car.rating}</span>
                                    </div>
                                </div>

                                <div className="p-5 flex-1 flex flex-col">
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

                                    <div className="mt-auto flex items-center justify-between">
                                        <div>
                                            <span className="text-2xl font-bold text-primary">${Number(car.price_per_day).toFixed(0)}</span>
                                            <span className="text-muted-foreground text-sm">/day</span>
                                        </div>
                                        <Button variant="secondary" size="sm">Details</Button>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                )}
            </div>
            <Footer />
        </div>
    );
};

// Quick helper component to see raw data if needed
// You can uncomment this to inspect data
// console.log("Cars Data:", cars);

export default Fleet;
