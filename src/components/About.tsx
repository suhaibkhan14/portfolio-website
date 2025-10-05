import { Code2, Database, Cloud, Shield } from "lucide-react";
import { Card } from "@/components/ui/card";

const About = () => {
  const strengths = [
    {
      icon: Code2,
      title: "Backend Systems",
      description: "Expert in building scalable server-side architectures",
    },
    {
      icon: Database,
      title: "Distributed Architecture",
      description: "Designing fault-tolerant distributed systems",
    },
    {
      icon: Cloud,
      title: "API Development",
      description: "RESTful & GraphQL APIs with best practices",
    },
    {
      icon: Shield,
      title: "Cloud Deployment",
      description: "AWS, Docker, Kubernetes expertise",
    },
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 bg-gradient-primary bg-clip-text text-transparent">
          About Me
        </h2>

        <div className="max-w-4xl mx-auto mb-16">
          <p className="text-lg text-muted-foreground text-center leading-relaxed">
            I'm a passionate web developer specializing in building scalable, high-performance backend systems 
            and seamless web experiences. I love turning complex problems into efficient, elegant solutions using 
            modern technologies and data-driven approaches. With expertise in distributed systems and cloud 
            architectures, I focus on creating robust applications that scale.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {strengths.map((strength, index) => (
            <Card
              key={index}
              className="p-6 bg-gradient-card border-border hover:border-primary transition-all duration-300 hover:shadow-glow-primary group animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <strength.icon className="w-12 h-12 text-primary mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-semibold mb-2 text-foreground">
                {strength.title}
              </h3>
              <p className="text-muted-foreground">{strength.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
