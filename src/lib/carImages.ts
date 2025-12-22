
// Car type is defined locally or partially


// Define the shape we need, compatible with the DB Car type
interface CarImageInput {
    name: string;
    category: string;
    image_url: string | null;
}

const CAR_IMAGE_MAP: Record<string, string> = {
    // Exact matches
    "Tesla Model S": "/cars/car-electric.jpg",
    "Mercedes S-Class": "/cars/car-sedan.jpg",
    "BMW M4": "/cars/bmw-m4.jpg",
    "Porsche 911": "/cars/porsche-911.jpg",
    "Audi Q7": "/cars/car-suv.jpg",
    "BMW X5": "/cars/car-suv.jpg",
    "Tesla Model 3": "/cars/tesla-model-3.jpg",
    "Tesla Model X": "/cars/car-suv.jpg",
    "Range Rover": "/cars/rangerover.jpeg",
};

const CATEGORY_IMAGE_MAP: Record<string, string> = {
    "Luxury": "/cars/car-sedan.jpg",
    "SUV": "/cars/car-suv.jpg",
    "Sports": "/cars/car-sports.jpg",
    "Electric": "/cars/car-electric.jpg",
    "Sedan": "/cars/car-sedan.jpg"
};

export const getCarImage = (car: CarImageInput): string => {
    // 1. Try local overrides
    if (CAR_IMAGE_MAP[car.name]) {
        return CAR_IMAGE_MAP[car.name];
    }

    // 2. Try partial match
    const partialMatch = Object.keys(CAR_IMAGE_MAP).find(key => car.name.includes(key));
    if (partialMatch) {
        return CAR_IMAGE_MAP[partialMatch];
    }

    // 3. Try DB image if it exists and looks valid (e.g. not a placeholder if we want to replace placeholders)
    // Actually, if we want to FORCE local images, we skip this if we have a category match?
    // Let's stick to: if we have a category match, prefer that over a potentially mistakenly empty DB value, 
    // BUT if the DB value is a real custom upload, we might want it.
    // For this fix, let's assume local assets are the source of truth for the demo.

    // 4. Fallback to category
    if (CATEGORY_IMAGE_MAP[car.category]) {
        return CATEGORY_IMAGE_MAP[car.category];
    }

    // 5. Last resort
    return car.image_url || "/placeholder.svg";
};
