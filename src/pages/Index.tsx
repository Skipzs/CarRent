import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturedCars from "@/components/FeaturedCars";
import HowItWorks from "@/components/HowItWorks";
import Categories from "@/components/Categories";
import Footer from "@/components/Footer";

const Index = () => {
  const [searchLocation, setSearchLocation] = useState("");
  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");

  const handleSearch = (location: string, pickup: string, returnD: string) => {
    setSearchLocation(location);
    setPickupDate(pickup);
    setReturnDate(returnD);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero onSearch={handleSearch} />
      <FeaturedCars 
        searchLocation={searchLocation}
        pickupDate={pickupDate}
        returnDate={returnDate}
      />
      <HowItWorks />
      <Categories />
      <Footer />
    </div>
  );
};

export default Index;
