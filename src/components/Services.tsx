import { Server, Lock, Database, CloudCog } from "lucide-react";
import { Card } from "@/components/ui/card";

const Services = () => {
  const services = [
    {
      icon: Server,
      title: "API & Microservices",
      description: "Design and implement scalable RESTful and GraphQL APIs with clean architecture patterns and comprehensive documentation.",
    },
    {
      icon: Lock,
      title: "Secure Authentication",
      description: "Implement robust authentication systems with JWT, OAuth, and role-based access control for enterprise-grade security.",
    },
    {
      icon: Database,
      title: "Database Optimization",
      description: "Design efficient database schemas, optimize queries, and implement caching strategies for high-performance data access.",
    },
    {
      icon: CloudCog,
      title: "Cloud Deployment",
      description: "Deploy and manage applications on AWS, Azure, or GCP with Docker containerization and Kubernetes orchestration.",
    },
  ];

  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 bg-gradient-primary bg-clip-text text-transparent">
          Backend Development Services
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Specialized in building robust, scalable backend solutions that power modern web applications
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <Card
              key={service.title}
              className="p-8 bg-gradient-card border-border hover:border-primary transition-all duration-300 hover:shadow-glow-primary group animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                  <service.icon className="w-8 h-8 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-foreground mb-2">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
