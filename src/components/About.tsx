import { Shield, Award, Users, Clock } from "lucide-react";
import controlRoomImage from "@/assets/control-room.jpg";

const About = () => {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block mb-4">
              <span className="text-accent font-semibold text-sm uppercase tracking-wider">About Us</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Protecting Pretoria for Over <span className="text-gradient">15 Years</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              Guardian Force Security has been the trusted name in private security services throughout Pretoria 
              and surrounding areas since 2009. Our commitment to excellence and rapid response has made us the 
              preferred choice for residential and corporate security solutions.
            </p>
            <p className="text-lg text-muted-foreground mb-8">
              We combine state-of-the-art technology with highly trained security professionals to provide 
              comprehensive protection for your home, business, and loved ones. Our local expertise and 
              community-focused approach ensure that we understand the unique security challenges facing 
              Pretoria residents.
            </p>

            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-start gap-4">
                <div className="bg-accent/10 p-3 rounded-lg">
                  <Shield className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Licensed & Insured</h3>
                  <p className="text-sm text-muted-foreground">Fully compliant with PSIRA regulations</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-accent/10 p-3 rounded-lg">
                  <Award className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Award Winning</h3>
                  <p className="text-sm text-muted-foreground">Recognized for excellence in security</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-accent/10 p-3 rounded-lg">
                  <Users className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Expert Team</h3>
                  <p className="text-sm text-muted-foreground">Highly trained security professionals</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-accent/10 p-3 rounded-lg">
                  <Clock className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">24/7 Monitoring</h3>
                  <p className="text-sm text-muted-foreground">Round-the-clock protection</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-elegant">
              <img
                src={controlRoomImage}
                alt="Security Control Room"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/50 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-accent text-accent-foreground p-6 rounded-xl shadow-glow">
              <div className="text-4xl font-bold mb-1">15+</div>
              <div className="text-sm font-semibold uppercase">Years of Excellence</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
