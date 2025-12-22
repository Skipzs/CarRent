import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";

// Curated list of high-quality car images from Unsplash
const CAR_IMAGES = {
    "Tesla Model S": "/cars/car-electric.jpg",
    "Mercedes S-Class": "/cars/car-sedan.jpg",
    "BMW M4": "/cars/car-sports.jpg",
    "Porsche 911": "/cars/car-sports.jpg",
    "Audi Q7": "/cars/car-suv.jpg",
    "BMW X5": "/cars/car-suv.jpg",
    "Tesla Model 3": "/cars/car-electric.jpg",
    "Tesla Model X": "/cars/car-suv.jpg",
    "Range Rover": "/cars/rangerover.jpeg",
    // Fallbacks for categories
    "Luxury": "/cars/car-sedan.jpg",
    "SUV": "/cars/car-suv.jpg",
    "Sports": "/cars/car-sports.jpg",
    "Electric": "/cars/car-electric.jpg",
    "Sedan": "/cars/car-sedan.jpg"
};

const AdminTools = () => {
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState<string[]>([]);
    const [debugInfo, setDebugInfo] = useState<any[]>([]);

    const addLog = (msg: string) => setStatus(prev => [...prev, `${new Date().toLocaleTimeString()}: ${msg}`]);

    const updateCarImages = async () => {
        setLoading(true);
        addLog("Fetching cars...");
        setDebugInfo([]);

        try {
            const { data: cars, error } = await supabase.from("cars").select("*");
            if (error) throw error;

            addLog(`Found ${cars.length} cars. Updating images...`);

            let updatedCount = 0;

            for (const car of cars) {
                let newImage = null;
                let matchType = "none";

                // 1. Exact Name Match
                if (CAR_IMAGES[car.name as keyof typeof CAR_IMAGES]) {
                    newImage = CAR_IMAGES[car.name as keyof typeof CAR_IMAGES];
                    matchType = "exact_name";
                }
                // 2. Partial Name Match (e.g. "Tesla Model Y" matches "Tesla Model 3" key if we wanted, but better: check if known key is in name)
                else {
                    const partialMatch = Object.keys(CAR_IMAGES).find(key => car.name.includes(key));
                    if (partialMatch) {
                        newImage = CAR_IMAGES[partialMatch as keyof typeof CAR_IMAGES];
                        matchType = "partial_name";
                    }
                    // 3. Category Match
                    else if (CAR_IMAGES[car.category as keyof typeof CAR_IMAGES]) {
                        newImage = CAR_IMAGES[car.category as keyof typeof CAR_IMAGES];
                        matchType = "category";
                    }
                }

                // Track debug info
                setDebugInfo(prev => [...prev, { name: car.name, category: car.category, matchType, newImage }]);

                // Start update if image found
                if (newImage) { // Force update even if not placeholder to ensure all match
                    const { error: updateError } = await supabase
                        .from("cars")
                        .update({ image_url: newImage })
                        .eq("id", car.id);

                    if (updateError) {
                        addLog(`Failed to update ${car.name}: ${updateError.message}`);
                    } else {
                        addLog(`Updated ${car.name} (Match: ${matchType})`);
                        updatedCount++;
                    }
                } else {
                    addLog(`Skipped ${car.name} (No image match found). Cat: ${car.category}`);
                }
            }

            addLog(`Finished! Updated ${updatedCount} cars.`);
            toast.success(`Updated ${updatedCount} cars`);

        } catch (error: any) {
            addLog(`Error: ${error.message}`);
            toast.error("Failed to update cars");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-background">
            <Navbar />
            <div className="container px-4 py-12">
                <h1 className="text-3xl font-bold mb-6">Admin Tools</h1>

                <div className="space-y-6">
                    <div className="p-6 border rounded-lg bg-card">
                        <h2 className="text-xl font-semibold mb-4">Database Maintenance</h2>
                        <p className="text-muted-foreground mb-4">
                            Update car placeholder images with real high-quality photos from Unsplash.
                        </p>
                        <Button
                            onClick={updateCarImages}
                            disabled={loading}
                        >
                            {loading ? "Updating..." : "Populate Car Images"}
                        </Button>
                    </div>

                    <div className="p-4 bg-muted rounded-lg font-mono text-sm h-64 overflow-y-auto">
                        {status.length === 0 ? "Ready..." : status.map((log, i) => (
                            <div key={i}>{log}</div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminTools;
