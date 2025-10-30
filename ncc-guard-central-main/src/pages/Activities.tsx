import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Trophy, 
  Heart, 
  Leaf, 
  BookOpen, 
  Users, 
  Dumbbell,
  Music,
  Plane
} from "lucide-react";

const activities = [
  {
    id: 1,
    title: "Sports & Physical Fitness",
    icon: Dumbbell,
    description: "Regular physical training including athletics, swimming, yoga, and various sports to maintain peak fitness levels.",
    benefits: ["Physical Endurance", "Teamwork", "Competitive Spirit", "Health & Wellness"],
  },
  {
    id: 2,
    title: "Social Service & Community Development",
    icon: Heart,
    description: "Participation in community service activities like blood donation camps, cleanliness drives, and rural development programs.",
    benefits: ["Social Awareness", "Community Service", "Leadership", "Compassion"],
  },
  {
    id: 3,
    title: "Environmental Conservation",
    icon: Leaf,
    description: "Tree plantation drives, waste management initiatives, and awareness programs on environmental protection.",
    benefits: ["Eco-Consciousness", "Sustainability", "Green Initiatives", "Nature Conservation"],
  },
  {
    id: 4,
    title: "Academic & Skill Development",
    icon: BookOpen,
    description: "Workshops, seminars, and training programs to enhance academic knowledge and develop practical skills.",
    benefits: ["Skill Enhancement", "Career Guidance", "Knowledge Building", "Personal Growth"],
  },
  {
    id: 5,
    title: "Cultural Activities",
    icon: Music,
    description: "Participation in cultural programs, competitions, and festivals showcasing talent in music, dance, and drama.",
    benefits: ["Cultural Awareness", "Talent Development", "Confidence Building", "Expression"],
  },
  {
    id: 6,
    title: "Adventure Training",
    icon: Plane,
    description: "Exciting adventure activities including trekking, rock climbing, parasailing, and water sports for building courage.",
    benefits: ["Courage", "Risk Management", "Physical Fitness", "Self-Confidence"],
  },
  {
    id: 7,
    title: "National Integration",
    icon: Users,
    description: "Programs promoting unity in diversity through inter-state camps, cultural exchanges, and national celebrations.",
    benefits: ["Unity", "Cultural Understanding", "National Pride", "Brotherhood"],
  },
  {
    id: 8,
    title: "Competitions & Championships",
    icon: Trophy,
    description: "Participation in drill competitions, shooting championships, and various inter-battalion tournaments.",
    benefits: ["Excellence", "Competitive Spirit", "Recognition", "Achievement"],
  },
];

const Activities = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">NCC Activities</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Diverse range of activities fostering all-round development of cadets through physical, mental, and social engagement
            </p>
          </div>

          {/* Activities Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {activities.map((activity) => {
              const Icon = activity.icon;
              return (
                <Card key={activity.id} className="hover:shadow-xl transition-all border-2 hover:border-secondary">
                  <CardHeader>
                    <div className="bg-secondary/10 p-3 rounded-lg mb-3 w-fit">
                      <Icon className="w-6 h-6 text-secondary" />
                    </div>
                    <CardTitle className="text-lg">{activity.title}</CardTitle>
                    <CardDescription className="text-sm">{activity.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <h4 className="font-semibold text-sm mb-2 text-primary">Benefits:</h4>
                    <div className="flex flex-wrap gap-2">
                      {activity.benefits.map((benefit, index) => (
                        <span
                          key={index}
                          className="bg-muted text-muted-foreground px-2 py-1 rounded-md text-xs font-medium"
                        >
                          {benefit}
                        </span>
                      ))}
                    </div>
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

export default Activities;