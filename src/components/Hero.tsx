import { Shield, Phone, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-security.jpg";

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Professional Security Guards"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/70" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 z-10 py-32">
        <div className="max-w-4xl">
          <div className="flex items-center gap-3 mb-6">
            <Shield className="h-16 w-16 text-accent" />
            <div className="h-12 w-1 bg-accent" />
            <span className="text-accent text-lg font-semibold tracking-wider">PRETORIA'S TRUSTED SECURITY PROVIDER</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-primary-foreground mb-6 leading-tight">
            Your Safety,
            <br />
            <span className="text-gradient">Our Priority</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8 max-w-2xl">
            Professional armed response, residential patrols, and corporate security solutions. 
            Protecting Pretoria's homes and businesses for over 15 years.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Button
              onClick={() => scrollToSection("contact")}
              size="lg"
              className="gradient-accent text-accent-foreground font-semibold text-lg px-8 py-6 shadow-glow hover:scale-105 transition-smooth"
            >
              <Phone className="mr-2 h-5 w-5" />
              Request a Quote
            </Button>
            <Button
              onClick={() => scrollToSection("services")}
              size="lg"
              variant="outline"
              className="bg-primary-foreground/10 text-primary-foreground border-primary-foreground/30 hover:bg-primary-foreground/20 font-semibold text-lg px-8 py-6 backdrop-blur-sm"
            >
              Our Services
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center md:text-left">
              <div className="text-3xl md:text-4xl font-bold text-accent mb-1">15+</div>
              <div className="text-sm text-primary-foreground/80 uppercase tracking-wide">Years of Service</div>
            </div>
            <div className="text-center md:text-left">
              <div className="text-3xl md:text-4xl font-bold text-accent mb-1">24/7</div>
              <div className="text-sm text-primary-foreground/80 uppercase tracking-wide">Armed Response</div>
            </div>
            <div className="text-center md:text-left">
              <div className="text-3xl md:text-4xl font-bold text-accent mb-1">1000+</div>
              <div className="text-sm text-primary-foreground/80 uppercase tracking-wide">Clients Protected</div>
            </div>
            <div className="text-center md:text-left">
              <div className="text-3xl md:text-4xl font-bold text-accent mb-1">&lt;5min</div>
              <div className="text-sm text-primary-foreground/80 uppercase tracking-wide">Response Time</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 border-2 border-accent rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-accent rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
