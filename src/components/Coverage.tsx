import { MapPin, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const areas = [
  "Centurion",
  "Hatfield",
  "Brooklyn",
  "Lynnwood",
  "Menlyn",
  "Waterkloof",
  "Garsfontein",
  "Faerie Glen",
  "Moreleta Park",
  "Silver Lakes",
  "The Wilds",
  "Arcadia"
];

const Coverage = () => {
  return (
    <section id="coverage" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">Service Coverage</span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mt-4 mb-6">
            Areas We <span className="text-gradient">Protect</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Guardian Force Security provides comprehensive protection across Pretoria's premier residential and commercial areas
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <Card className="border-accent/20">
            <CardHeader>
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-accent/10 p-3 rounded-lg">
                  <MapPin className="h-6 w-6 text-accent" />
                </div>
                <CardTitle className="text-2xl">Coverage Areas</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                {areas.map((area, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0" />
                    <span className="text-foreground font-medium">{area}</span>
                  </div>
                ))}
              </div>
              <p className="text-muted-foreground mt-6 text-sm">
                * Additional areas available upon request. Contact us to confirm coverage in your location.
              </p>
            </CardContent>
          </Card>

          <Card className="border-accent/20 bg-gradient-to-br from-primary to-primary/80">
            <CardHeader>
              <CardTitle className="text-2xl text-primary-foreground">Strategic Positioning</CardTitle>
            </CardHeader>
            <CardContent className="text-primary-foreground/90">
              <p className="mb-4">
                Our patrol vehicles and response units are strategically positioned throughout Pretoria to ensure rapid response times to any emergency.
              </p>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="bg-accent text-accent-foreground rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 font-bold">
                    1
                  </div>
                  <div>
                    <div className="font-semibold text-primary-foreground mb-1">Multiple Response Units</div>
                    <div className="text-sm text-primary-foreground/80">Units stationed across all coverage areas</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-accent text-accent-foreground rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 font-bold">
                    2
                  </div>
                  <div>
                    <div className="font-semibold text-primary-foreground mb-1">GPS Tracking</div>
                    <div className="text-sm text-primary-foreground/80">Real-time vehicle tracking for optimal deployment</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-accent text-accent-foreground rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 font-bold">
                    3
                  </div>
                  <div>
                    <div className="font-semibold text-primary-foreground mb-1">Community Integration</div>
                    <div className="text-sm text-primary-foreground/80">Strong partnerships with local law enforcement</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="bg-muted rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold text-foreground mb-4">
            Don't See Your Area Listed?
          </h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            We're constantly expanding our coverage areas. Contact us to discuss security solutions for your location.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center justify-center gradient-accent text-accent-foreground font-semibold px-8 py-3 rounded-lg shadow-glow hover:scale-105 transition-smooth"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
};

export default Coverage;
