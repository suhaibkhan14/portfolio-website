import { ExternalLink } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const Projects = () => {
  const projects = [
    {
      title: "All-Encompassing Camera Application",
      date: "October 2024",
      description: "Real-time computer vision application featuring object detection, facial recognition, and image classification using advanced OpenCV algorithms.",
      tech: ["Python", "OpenCV", "Computer Vision", "Image Processing"],
      link: "#"
    },
    {
      title: "College Prediction System",
      date: "October 2024",
      description: "Full-stack web application that predicts college admission probabilities based on academic performance, featuring dynamic data processing and MySQL integration.",
      tech: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL", "XAMPP"],
      link: "#"
    },
    {
      title: "Breast Cancer Analysis",
      date: "July 2024",
      description: "Statistical analysis and predictive modeling for breast cancer diagnosis using advanced regression techniques and R programming for healthcare insights.",
      tech: ["R", "Regression Analysis", "Statistical Modeling", "Healthcare Analytics"],
      link: "#"
    },
  ];

  return (
    <section id="projects" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 bg-gradient-primary bg-clip-text text-transparent">
          Featured Projects
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Showcasing real-world applications and solutions built with modern technologies
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <Card
              key={project.title}
              className="p-6 bg-gradient-card border-border hover:border-primary transition-all duration-300 hover:shadow-glow-primary group flex flex-col animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex-1">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <ExternalLink className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>

                <p className="text-sm text-muted-foreground mb-4">{project.date}</p>
                <p className="text-foreground mb-6 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech) => (
                    <Badge
                      key={tech}
                      variant="secondary"
                      className="bg-muted hover:bg-primary hover:text-primary-foreground transition-colors"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>

              <Button
                variant="outline"
                className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                asChild
              >
                <a href={project.link} target="_blank" rel="noopener noreferrer">
                  View Project
                </a>
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
