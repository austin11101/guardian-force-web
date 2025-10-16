import { Shield, Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from "lucide-react";

const Footer = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="gradient-hero py-12 border-t border-accent/20">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Shield className="h-10 w-10 text-accent" />
              <div className="flex flex-col">
                <span className="text-primary-foreground font-bold text-xl leading-tight">
                  Guardian Force
                </span>
                <span className="text-accent text-xs font-semibold tracking-wider">SECURITY</span>
              </div>
            </div>
            <p className="text-primary-foreground/80 mb-4">
              Protecting Pretoria's homes and businesses with professional security solutions since 2009.
            </p>
            <div className="flex gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary-foreground/10 hover:bg-accent text-primary-foreground hover:text-accent-foreground p-2 rounded-lg transition-smooth"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary-foreground/10 hover:bg-accent text-primary-foreground hover:text-accent-foreground p-2 rounded-lg transition-smooth"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary-foreground/10 hover:bg-accent text-primary-foreground hover:text-accent-foreground p-2 rounded-lg transition-smooth"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-primary-foreground font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => scrollToSection("home")}
                  className="text-primary-foreground/80 hover:text-accent transition-smooth"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("about")}
                  className="text-primary-foreground/80 hover:text-accent transition-smooth"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("services")}
                  className="text-primary-foreground/80 hover:text-accent transition-smooth"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("coverage")}
                  className="text-primary-foreground/80 hover:text-accent transition-smooth"
                >
                  Coverage Areas
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("team")}
                  className="text-primary-foreground/80 hover:text-accent transition-smooth"
                >
                  Our Team
                </button>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-primary-foreground font-bold text-lg mb-4">Services</h3>
            <ul className="space-y-2 text-primary-foreground/80">
              <li>Armed Response</li>
              <li>Corporate Security</li>
              <li>Residential Patrols</li>
              <li>CCTV Monitoring</li>
              <li>Access Control</li>
              <li>Event Security</li>
              <li>VIP Protection</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-primary-foreground font-bold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                <div>
                  <a href="tel:+27123456789" className="text-primary-foreground/80 hover:text-accent transition-smooth">
                    +27 12 345 6789
                  </a>
                  <div className="text-xs text-primary-foreground/60">24/7 Emergency</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                <a href="mailto:info@guardianforce.co.za" className="text-primary-foreground/80 hover:text-accent transition-smooth">
                  info@guardianforce.co.za
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                <div className="text-primary-foreground/80">
                  123 Security Avenue<br />
                  Menlyn, Pretoria 0181
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-primary-foreground/60 text-sm text-center md:text-left">
              © {new Date().getFullYear()} Guardian Force Security. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-primary-foreground/60">
              <span>PSIRA Reg: 1234567</span>
              <span>•</span>
              <span>Fully Licensed & Insured</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
