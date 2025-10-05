import { GraduationCap } from "lucide-react";
import { Card } from "@/components/ui/card";

const Education = () => {
  return (
    <section id="education" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 bg-gradient-primary bg-clip-text text-transparent">
          Education
        </h2>

        <div className="max-w-3xl mx-auto">
          <Card className="p-8 bg-gradient-card border-border hover:border-primary transition-all duration-300 hover:shadow-glow-primary animate-fade-in">
            <div className="flex items-start gap-6">
              <div className="p-4 bg-primary/10 rounded-lg">
                <GraduationCap className="w-8 h-8 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-foreground mb-2">
                  B.Tech in Computer Science Engineering
                </h3>
                <p className="text-primary font-semibold mb-2">
                  Lovely Professional University
                </p>
                <p className="text-muted-foreground">Class of 2026</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Education;
