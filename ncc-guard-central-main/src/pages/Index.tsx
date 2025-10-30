import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Award, Target, Users, Shield } from "lucide-react";
import nccGirlsMarching from "@/assets/ncc-girls-marching.png";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block">
                <span className="bg-accent text-accent-foreground px-4 py-2 rounded-full text-sm font-semibold">
                  Unity and Discipline
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary leading-tight">
                6 Andhra Girls Battalion
              </h1>
              <p className="text-xl text-muted-foreground">
                National Cadet Corps, Anantapur
              </p>
              <p className="text-base text-foreground/80 leading-relaxed">
                Building tomorrow's leaders through discipline, dedication, and service to the nation. 
                Join us in our mission to develop character, courage, and commitment among young cadets.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button 
                  size="lg" 
                  className="bg-secondary hover:bg-secondary/90"
                  onClick={() => navigate("/camps")}
                >
                  Explore Camps
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  onClick={() => navigate("/activities")}
                >
                  View Activities
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-2xl transform rotate-3"></div>
              <img 
                src={nccGirlsMarching} 
                alt="NCC Girls Marching" 
                className="relative rounded-2xl shadow-2xl w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-primary mb-12">
            Our Core Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Shield,
                title: "Discipline",
                description: "Building strong character through structured training and self-control",
              },
              {
                icon: Target,
                title: "Excellence",
                description: "Striving for the highest standards in all activities and endeavors",
              },
              {
                icon: Users,
                title: "Unity",
                description: "Fostering teamwork and national integration among diverse cadets",
              },
              {
                icon: Award,
                title: "Leadership",
                description: "Developing future leaders with courage, commitment, and confidence",
              },
            ].map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className="bg-card p-6 rounded-xl shadow-lg hover:shadow-xl transition-all border-2 border-transparent hover:border-primary"
                >
                  <div className="bg-primary/10 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-primary">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Serve the Nation?
          </h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Join the NCC and embark on a journey of self-discovery, leadership, and national service
          </p>
          <Button 
            size="lg" 
            variant="secondary"
            onClick={() => navigate("/login")}
            className="bg-accent hover:bg-accent/90 text-accent-foreground"
          >
            Access Portal
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;