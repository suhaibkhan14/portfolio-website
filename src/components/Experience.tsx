import { Briefcase } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Experience = () => {
  return (
    <section id="experience" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 bg-gradient-primary bg-clip-text text-transparent">
          Experience
        </h2>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-primary"></div>

            <Card className="p-8 bg-gradient-card border-border hover:border-primary transition-all duration-300 hover:shadow-glow-primary animate-fade-in ml-20">
              <div className="absolute -left-12 top-8">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center shadow-glow-primary">
                  <Briefcase className="w-8 h-8 text-primary-foreground" />
                </div>
              </div>

              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">
                    TATA Prashikshan Intern
                  </h3>
                  <p className="text-muted-foreground">January 2025</p>
                </div>
              </div>

              <p className="text-foreground mb-4">
                Built interactive Tableau dashboards analyzing sales trends, customer insights, and KPIs. 
                Transformed complex data into actionable business intelligence, enabling data-driven decision making.
              </p>

              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary" className="bg-muted hover:bg-muted/80">
                  Tableau
                </Badge>
                <Badge variant="secondary" className="bg-muted hover:bg-muted/80">
                  MS Excel
                </Badge>
                <Badge variant="secondary" className="bg-muted hover:bg-muted/80">
                  Business Analysis
                </Badge>
                <Badge variant="secondary" className="bg-muted hover:bg-muted/80">
                  Data Visualization
                </Badge>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
