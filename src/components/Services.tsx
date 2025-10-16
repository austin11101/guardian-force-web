import { Shield, Video, Lock, Users, Eye, Briefcase, UserCheck } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const services = [
  {
    icon: Shield,
    title: "Armed Response",
    description: "24/7 rapid armed response with average arrival time under 5 minutes. Our patrol vehicles are strategically positioned throughout Pretoria for maximum coverage."
  },
  {
    icon: Briefcase,
    title: "Corporate Security",
    description: "Comprehensive security solutions for businesses including access control, guard services, and security assessments tailored to your corporate needs."
  },
  {
    icon: Users,
    title: "Residential Patrols",
    description: "Regular neighborhood patrols and perimeter checks to deter criminal activity and ensure the safety of your home and family."
  },
  {
    icon: Video,
    title: "CCTV Installation & Monitoring",
    description: "Professional installation of high-definition surveillance systems with 24/7 monitoring from our state-of-the-art control center."
  },
  {
    icon: Lock,
    title: "Access Control",
    description: "Advanced access control systems including biometric readers, card access, and integrated security management solutions."
  },
  {
    icon: Eye,
    title: "Event Security",
    description: "Professional security personnel for corporate events, private functions, and special occasions. Experienced in crowd management and VIP protection."
  },
  {
    icon: UserCheck,
    title: "VIP Protection",
    description: "Discreet and professional close protection services for executives, dignitaries, and high-profile individuals requiring enhanced security measures."
  }
];

const Services = () => {
  return (
    <section id="services" className="py-20 gradient-hero">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">Our Services</span>
          <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground mt-4 mb-6">
            Comprehensive Security Solutions
          </h2>
          <p className="text-xl text-primary-foreground/80 max-w-3xl mx-auto">
            From armed response to CCTV monitoring, we provide complete security coverage for homes and businesses across Pretoria
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card key={index} className="bg-card/95 backdrop-blur-sm border-accent/20 hover:shadow-glow transition-smooth hover:scale-105">
              <CardHeader>
                <div className="bg-accent/10 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                  <service.icon className="h-7 w-7 text-accent" />
                </div>
                <CardTitle className="text-xl text-foreground">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground text-base">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 bg-card/95 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-accent/20">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-accent mb-2">100%</div>
              <div className="text-foreground font-semibold mb-1">Uptime Guarantee</div>
              <div className="text-sm text-muted-foreground">Our systems are always operational</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent mb-2">&lt;5min</div>
              <div className="text-foreground font-semibold mb-1">Response Time</div>
              <div className="text-sm text-muted-foreground">Average emergency arrival time</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent mb-2">24/7</div>
              <div className="text-foreground font-semibold mb-1">Support Available</div>
              <div className="text-sm text-muted-foreground">Round-the-clock monitoring and assistance</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
