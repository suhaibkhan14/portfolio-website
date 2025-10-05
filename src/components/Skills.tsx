import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend",
      skills: [
        "HTML5", "CSS3", "JavaScript (ES6+)", "React", "Vue", "Angular",
        "Tailwind CSS", "Accessibility", "Webpack"
      ],
      color: "text-primary"
    },
    {
      title: "Backend",
      skills: [
        "Node.js", "Python (Django/Flask)", "Java (Spring Boot)", "PHP", "Go",
        "REST APIs", "GraphQL", "SQL/NoSQL", "Microservices", "Authentication",
        "Caching", "Message Queues"
      ],
      color: "text-secondary"
    },
    {
      title: "DevOps & Tools",
      skills: [
        "Git", "GitHub/GitLab", "Docker", "Kubernetes", "AWS", "Azure",
        "GCP", "CI/CD", "Testing", "Agile", "Linux"
      ],
      color: "text-primary"
    }
  ];

  return (
    <section id="skills" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 bg-gradient-primary bg-clip-text text-transparent">
          Technical Skills
        </h2>

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <Card
              key={category.title}
              className="p-6 bg-gradient-card border-border hover:border-primary transition-all duration-300 hover:shadow-glow-primary animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <h3 className={`text-2xl font-bold mb-6 ${category.color}`}>
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <Badge
                    key={skill}
                    variant="secondary"
                    className="bg-muted hover:bg-primary hover:text-primary-foreground transition-colors duration-300 cursor-default"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
