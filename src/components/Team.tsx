import { Shield, Award, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const teamMembers = [
  {
    name: "David Malherbe",
    role: "Managing Director",
    experience: "20+ years in security management",
    certification: "PSIRA Grade A"
  },
  {
    name: "Sarah van der Merwe",
    role: "Operations Manager",
    experience: "15 years security operations",
    certification: "PSIRA Grade A"
  },
  {
    name: "Michael Nkosi",
    role: "Head of Armed Response",
    experience: "12 years tactical response",
    certification: "PSIRA Certified"
  },
  {
    name: "Lisa Botha",
    role: "Control Room Manager",
    experience: "10 years monitoring systems",
    certification: "PSIRA Certified"
  }
];

const Team = () => {
  return (
    <section id="team" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">Our Team</span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mt-4 mb-6">
            Meet the <span className="text-gradient">Professionals</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our experienced management team brings decades of security expertise and local knowledge to protect your interests
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {teamMembers.map((member, index) => (
            <Card key={index} className="border-accent/20 hover:shadow-elegant transition-smooth">
              <CardContent className="pt-6">
                <div className="bg-gradient-to-br from-primary to-primary/80 rounded-lg h-48 flex items-center justify-center mb-4">
                  <Users className="h-20 w-20 text-accent" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-1">{member.name}</h3>
                <div className="text-accent font-semibold mb-3">{member.role}</div>
                <div className="text-sm text-muted-foreground mb-2">{member.experience}</div>
                <div className="flex items-center gap-2 text-sm">
                  <Award className="h-4 w-4 text-accent" />
                  <span className="text-muted-foreground">{member.certification}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <Card className="border-accent/20 bg-gradient-to-br from-primary to-primary/90">
            <CardContent className="pt-8 text-center">
              <Shield className="h-12 w-12 text-accent mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-primary-foreground mb-2">Rigorous Training</h3>
              <p className="text-primary-foreground/80">
                All security personnel undergo extensive training and regular skills assessments
              </p>
            </CardContent>
          </Card>

          <Card className="border-accent/20 bg-gradient-to-br from-primary to-primary/90">
            <CardContent className="pt-8 text-center">
              <Award className="h-12 w-12 text-accent mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-primary-foreground mb-2">Fully Certified</h3>
              <p className="text-primary-foreground/80">
                Every team member is PSIRA registered and maintains current certifications
              </p>
            </CardContent>
          </Card>

          <Card className="border-accent/20 bg-gradient-to-br from-primary to-primary/90">
            <CardContent className="pt-8 text-center">
              <Users className="h-12 w-12 text-accent mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-primary-foreground mb-2">Local Expertise</h3>
              <p className="text-primary-foreground/80">
                Deep understanding of Pretoria's unique security landscape and challenges
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Team;
