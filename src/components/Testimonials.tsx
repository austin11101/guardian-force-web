import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    name: "Johan Pretorius",
    location: "Waterkloof",
    rating: 5,
    text: "Guardian Force has been protecting our home for 5 years. Their response time is incredible and the peace of mind they provide is invaluable. Highly professional team!"
  },
  {
    name: "Michelle Roberts",
    location: "Menlyn",
    rating: 5,
    text: "As a business owner, I need reliable security. Guardian Force's corporate security solutions have been outstanding. Professional guards and excellent communication."
  },
  {
    name: "Thabo Molefe",
    location: "Centurion",
    rating: 5,
    text: "Quick response when we had an emergency. The armed response team arrived within 3 minutes and handled the situation professionally. Cannot recommend them enough!"
  },
  {
    name: "Amanda van Niekerk",
    location: "Brooklyn",
    rating: 5,
    text: "Their CCTV monitoring service is top-notch. We've had several attempted break-ins that were prevented thanks to their vigilant control room staff. Worth every cent."
  },
  {
    name: "Peter Bosman",
    location: "Lynnwood",
    rating: 5,
    text: "I've tried other security companies before, but Guardian Force is in a league of their own. Professional, reliable, and always available when you need them."
  },
  {
    name: "Linda Naidoo",
    location: "Faerie Glen",
    rating: 5,
    text: "The residential patrol service gives our entire neighborhood peace of mind. The guards are friendly and professional. Great value for money!"
  }
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-20 gradient-hero">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground mt-4 mb-6">
            What Our Clients Say
          </h2>
          <p className="text-xl text-primary-foreground/80 max-w-3xl mx-auto">
            Don't just take our word for it - hear from satisfied clients across Pretoria
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-card/95 backdrop-blur-sm border-accent/20 hover:shadow-glow transition-smooth">
              <CardContent className="pt-6">
                <Quote className="h-10 w-10 text-accent mb-4 opacity-50" />
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 italic">"{testimonial.text}"</p>
                <div className="border-t border-border pt-4">
                  <div className="font-semibold text-foreground">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.location}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-8 bg-card/95 backdrop-blur-sm rounded-2xl px-12 py-8 border border-accent/20">
            <div>
              <div className="text-4xl font-bold text-accent mb-1">4.9</div>
              <div className="flex gap-1 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                ))}
              </div>
              <div className="text-sm text-muted-foreground">Average Rating</div>
            </div>
            <div className="h-16 w-px bg-border" />
            <div>
              <div className="text-4xl font-bold text-accent mb-1">500+</div>
              <div className="text-sm text-muted-foreground">Happy Clients</div>
            </div>
            <div className="h-16 w-px bg-border" />
            <div>
              <div className="text-4xl font-bold text-accent mb-1">98%</div>
              <div className="text-sm text-muted-foreground">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
