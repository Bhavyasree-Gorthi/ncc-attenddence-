import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, Mountain, Award, Shield, Users, Flag, Target } from "lucide-react";

const camps = [
  {
    id: 1,
    title: "Republic Day Camp (RDC)",
    icon: Flag,
    description: "The most prestigious camp where cadets from all over India participate in the Republic Day Parade at Rajpath, New Delhi.",
    duration: "30 Days",
    highlights: ["Cultural Programs", "Parade Training", "Adventure Activities", "Inter-Directorate Competitions"],
  },
  {
    id: 2,
    title: "All India Thal Sainik Camp (AITSC)",
    icon: Shield,
    description: "An intensive camp focusing on military training, discipline, and leadership development for army wing cadets.",
    duration: "12 Days",
    highlights: ["Field Craft", "Weapon Training", "Map Reading", "Tactical Exercises"],
  },
  {
    id: 3,
    title: "Army Attachment Camp (AAC)",
    icon: Target,
    description: "Cadets get hands-on experience by attaching with army units to understand military life and operations.",
    duration: "10 Days",
    highlights: ["Live Army Experience", "Military Training", "Professional Guidance", "Regimental Life"],
  },
  {
    id: 4,
    title: "Advanced Leadership Camp (ALC)",
    icon: Award,
    description: "Designed to enhance leadership qualities and decision-making skills among senior cadets.",
    duration: "10 Days",
    highlights: ["Leadership Training", "Group Discussions", "Case Studies", "Team Building"],
  },
  {
    id: 5,
    title: "Mountaineering Camp (MC)",
    icon: Mountain,
    description: "Adventure training in mountainous terrain focusing on rock climbing, trekking, and survival skills.",
    duration: "14 Days",
    highlights: ["Rock Climbing", "Trekking", "Survival Training", "High Altitude Training"],
  },
  {
    id: 6,
    title: "Annual Training Camp (ATC)",
    icon: Calendar,
    description: "Regular camp conducted annually for all cadets covering basic military training and discipline.",
    duration: "12 Days",
    highlights: ["Drill Practice", "Weapon Training", "Firing", "Cultural Activities"],
  },
  {
    id: 7,
    title: "Combined Annual Training Camp (CATC)",
    icon: Users,
    description: "Joint camp with cadets from multiple battalions for integrated training and cultural exchange.",
    duration: "12 Days",
    highlights: ["Inter-Battalion Competitions", "Cultural Exchange", "Sports", "Combined Drills"],
  },
];

const Camps = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">NCC Training Camps</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive training programs designed to build character, discipline, and leadership among cadets
            </p>
          </div>

          {/* Camps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {camps.map((camp) => {
              const Icon = camp.icon;
              return (
                <Card key={camp.id} className="hover:shadow-xl transition-all border-2 hover:border-primary">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-2">
                      <div className="bg-primary/10 p-3 rounded-lg">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <span className="bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-semibold">
                        {camp.duration}
                      </span>
                    </div>
                    <CardTitle className="text-xl">{camp.title}</CardTitle>
                    <CardDescription className="text-sm">{camp.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <h4 className="font-semibold text-sm mb-2 text-primary">Key Highlights:</h4>
                    <ul className="space-y-1">
                      {camp.highlights.map((highlight, index) => (
                        <li key={index} className="text-sm flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-secondary rounded-full"></span>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Camps;