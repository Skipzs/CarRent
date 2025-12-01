import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Car, Menu, X, User } from "lucide-react";

const Navbar = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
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

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div 
            className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity"
            onClick={() => navigate("/")}
          >
            <div className="bg-primary rounded-lg p-2">
              <Car className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">DriveEase</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <button 
              onClick={() => {
                navigate("/");
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Home
            </button>
            <button 
              onClick={() => {
                navigate("/");
                setTimeout(() => {
                  document.getElementById("featured-cars")?.scrollIntoView({ behavior: "smooth" });
                }, 100);
              }}
              className="text-muted-foreground hover:text-primary transition-colors font-medium"
            >
              Fleet
            </button>
            <button 
              onClick={() => {
                navigate("/");
                setTimeout(() => {
                  document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" });
                }, 100);
              }}
              className="text-muted-foreground hover:text-primary transition-colors font-medium"
            >
              How It Works
            </button>
            <button 
              onClick={() => {
                navigate("/");
                setTimeout(() => {
                  document.getElementById("categories")?.scrollIntoView({ behavior: "smooth" });
                }, 100);
              }}
              className="text-muted-foreground hover:text-primary transition-colors font-medium"
            >
              Categories
            </button>
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <Button variant="default" onClick={() => navigate("/dashboard")}>
                <User className="mr-2 h-4 w-4" />
                Dashboard
              </Button>
            ) : (
              <>
                <Button variant="ghost" onClick={() => navigate("/auth")}>
                  Sign In
                </Button>
                <Button variant="default" onClick={() => navigate("/auth?mode=signup")}>
                  Get Started
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-secondary transition-colors"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col gap-4">
              <button 
                onClick={() => { 
                  navigate("/"); 
                  setIsOpen(false);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-foreground hover:text-primary transition-colors font-medium py-2 text-left"
              >
                Home
              </button>
              <button 
                onClick={() => {
                  navigate("/");
                  setIsOpen(false);
                  setTimeout(() => {
                    document.getElementById("featured-cars")?.scrollIntoView({ behavior: "smooth" });
                  }, 100);
                }}
                className="text-muted-foreground hover:text-primary transition-colors font-medium py-2 text-left"
              >
                Fleet
              </button>
              <button 
                onClick={() => {
                  navigate("/");
                  setIsOpen(false);
                  setTimeout(() => {
                    document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" });
                  }, 100);
                }}
                className="text-muted-foreground hover:text-primary transition-colors font-medium py-2 text-left"
              >
                How It Works
              </button>
              <button 
                onClick={() => {
                  navigate("/");
                  setIsOpen(false);
                  setTimeout(() => {
                    document.getElementById("categories")?.scrollIntoView({ behavior: "smooth" });
                  }, 100);
                }}
                className="text-muted-foreground hover:text-primary transition-colors font-medium py-2 text-left"
              >
                Categories
              </button>
              <div className="flex flex-col gap-2 pt-4 border-t border-border">
                {user ? (
                  <Button variant="default" className="w-full" onClick={() => navigate("/dashboard")}>
                    <User className="mr-2 h-4 w-4" />
                    Dashboard
                  </Button>
                ) : (
                  <>
                    <Button variant="ghost" className="w-full" onClick={() => navigate("/auth")}>
                      Sign In
                    </Button>
                    <Button variant="default" className="w-full" onClick={() => navigate("/auth?mode=signup")}>
                      Get Started
                    </Button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
