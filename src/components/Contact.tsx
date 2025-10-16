import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent } from "@/components/ui/card";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // In a real implementation, you would send this to your backend
    toast({
      title: "Quote Request Received!",
      description: "We'll contact you within 24 hours to discuss your security needs.",
    });
    
    setFormData({ name: "", email: "", phone: "", service: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">Contact Us</span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mt-4 mb-6">
            Get Your <span className="text-gradient">Free Quote</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Ready to protect what matters most? Contact us today for a customized security solution
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          <Card className="border-accent/20 hover:shadow-elegant transition-smooth">
            <CardContent className="pt-6 text-center">
              <div className="bg-accent/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="h-8 w-8 text-accent" />
              </div>
              <h3 className="font-semibold text-foreground text-lg mb-2">Phone</h3>
              <a href="tel:+27123456789" className="text-muted-foreground hover:text-accent transition-smooth">
                +27 12 345 6789
              </a>
              <div className="text-sm text-muted-foreground mt-1">24/7 Emergency Line</div>
            </CardContent>
          </Card>

          <Card className="border-accent/20 hover:shadow-elegant transition-smooth">
            <CardContent className="pt-6 text-center">
              <div className="bg-accent/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="h-8 w-8 text-accent" />
              </div>
              <h3 className="font-semibold text-foreground text-lg mb-2">Email</h3>
              <a href="mailto:info@guardianforce.co.za" className="text-muted-foreground hover:text-accent transition-smooth">
                info@guardianforce.co.za
              </a>
              <div className="text-sm text-muted-foreground mt-1">Response within 4 hours</div>
            </CardContent>
          </Card>

          <Card className="border-accent/20 hover:shadow-elegant transition-smooth">
            <CardContent className="pt-6 text-center">
              <div className="bg-accent/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-8 w-8 text-accent" />
              </div>
              <h3 className="font-semibold text-foreground text-lg mb-2">Address</h3>
              <div className="text-muted-foreground">
                123 Security Avenue
                <br />
                Menlyn, Pretoria 0181
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <Card className="border-accent/20">
              <CardContent className="pt-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                        Full Name *
                      </label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="John Smith"
                        className="border-border"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                        Phone Number *
                      </label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        placeholder="+27 12 345 6789"
                        className="border-border"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                      Email Address *
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="john@example.com"
                      className="border-border"
                    />
                  </div>

                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-foreground mb-2">
                      Service Required *
                    </label>
                    <Input
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      required
                      placeholder="e.g., Armed Response, CCTV Installation"
                      className="border-border"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                      Message
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Tell us about your security needs..."
                      className="border-border resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full gradient-accent text-accent-foreground font-semibold shadow-glow hover:scale-105 transition-smooth"
                    size="lg"
                  >
                    <Send className="mr-2 h-5 w-5" />
                    Request Quote
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          <div>
            <Card className="border-accent/20 bg-gradient-to-br from-primary to-primary/90 mb-6">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4 mb-6">
                  <Clock className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xl font-bold text-primary-foreground mb-2">Operating Hours</h3>
                    <div className="space-y-1 text-primary-foreground/90">
                      <div className="flex justify-between">
                        <span>Emergency Response:</span>
                        <span className="font-semibold text-accent">24/7</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Office Hours:</span>
                        <span className="font-semibold">Mon-Fri: 8AM-5PM</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Weekend Office:</span>
                        <span className="font-semibold">Sat: 9AM-1PM</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="bg-muted rounded-2xl overflow-hidden h-80">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3592.2876899999996!2d28.277583!3d-25.784167!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDQ3JzAzLjAiUyAyOMKwMTYnMzkuMyJF!5e0!3m2!1sen!2sza!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Guardian Force Security Location"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
