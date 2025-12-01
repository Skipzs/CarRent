import { Button } from "@/components/ui/button";
import { Car, Zap, Truck, Sparkles } from "lucide-react";

const categories = [
  {
    icon: Sparkles,
    title: "Luxury",
    description: "Premium vehicles for special occasions",
    count: "24 cars",
  },
  {
    icon: Zap,
    title: "Sports",
    description: "High-performance driving experiences",
    count: "18 cars",
  },
  {
    icon: Truck,
    title: "SUV",
    description: "Spacious and versatile for adventures",
    count: "32 cars",
  },
  {
    icon: Car,
    title: "Electric",
    description: "Eco-friendly modern transportation",
    count: "28 cars",
  },
];

const Categories = () => {
  return (
    <section id="categories" className="py-20 bg-secondary/30">
      <div className="container px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-foreground">Browse by Category</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Find the perfect vehicle type for your journey
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <div
              key={index}
              className="group bg-card border border-border rounded-xl p-8 text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-2 hover:border-primary cursor-pointer"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4 group-hover:bg-primary/20 transition-colors">
                <category.icon className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-foreground">{category.title}</h3>
              <p className="text-muted-foreground mb-3">{category.description}</p>
              <p className="text-sm text-primary font-semibold">{category.count}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg">
            View All Categories
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Categories;
