import { useState, useEffect } from "react";
import { Shield, Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-smooth ${
          isScrolled ? "bg-primary/95 backdrop-blur-md shadow-elegant" : "bg-primary/80"
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollToSection("home")}>
              <Shield className="h-10 w-10 text-accent" />
              <div className="flex flex-col">
                <span className="text-primary-foreground font-bold text-xl leading-tight">
                  Guardian Force
                </span>
                <span className="text-accent text-xs font-semibold tracking-wider">SECURITY</span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              <button
                onClick={() => scrollToSection("home")}
                className="text-primary-foreground hover:text-accent transition-smooth font-medium"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="text-primary-foreground hover:text-accent transition-smooth font-medium"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("services")}
                className="text-primary-foreground hover:text-accent transition-smooth font-medium"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection("coverage")}
                className="text-primary-foreground hover:text-accent transition-smooth font-medium"
              >
                Coverage
              </button>
              <button
                onClick={() => scrollToSection("team")}
                className="text-primary-foreground hover:text-accent transition-smooth font-medium"
              >
                Team
              </button>
              <button
                onClick={() => scrollToSection("testimonials")}
                className="text-primary-foreground hover:text-accent transition-smooth font-medium"
              >
                Testimonials
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-primary-foreground hover:text-accent transition-smooth font-medium"
              >
                Contact
              </button>
              <Button
                onClick={() => scrollToSection("contact")}
                className="gradient-accent text-accent-foreground font-semibold shadow-glow hover:scale-105 transition-smooth"
              >
                <Phone className="mr-2 h-4 w-4" />
                Request Quote
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden text-primary-foreground"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-primary/95 backdrop-blur-md border-t border-accent/20">
            <div className="container mx-auto px-4 py-6 flex flex-col gap-4">
              <button
                onClick={() => scrollToSection("home")}
                className="text-primary-foreground hover:text-accent transition-smooth font-medium text-left py-2"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="text-primary-foreground hover:text-accent transition-smooth font-medium text-left py-2"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("services")}
                className="text-primary-foreground hover:text-accent transition-smooth font-medium text-left py-2"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection("coverage")}
                className="text-primary-foreground hover:text-accent transition-smooth font-medium text-left py-2"
              >
                Coverage
              </button>
              <button
                onClick={() => scrollToSection("team")}
                className="text-primary-foreground hover:text-accent transition-smooth font-medium text-left py-2"
              >
                Team
              </button>
              <button
                onClick={() => scrollToSection("testimonials")}
                className="text-primary-foreground hover:text-accent transition-smooth font-medium text-left py-2"
              >
                Testimonials
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-primary-foreground hover:text-accent transition-smooth font-medium text-left py-2"
              >
                Contact
              </button>
              <Button
                onClick={() => scrollToSection("contact")}
                className="gradient-accent text-accent-foreground font-semibold shadow-glow w-full"
              >
                <Phone className="mr-2 h-4 w-4" />
                Request Quote
              </Button>
            </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navigation;
