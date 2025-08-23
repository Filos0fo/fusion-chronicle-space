import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, ArrowRight } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "NeuroFlow AI Platform",
    description: "Revolutionary AI-powered platform for neural network visualization and real-time data processing.",
    category: "AI/ML",
    tech: ["React", "TensorFlow", "Python", "WebGL"],
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop",
    status: "Live"
  },
  {
    id: 2,
    title: "Quantum Commerce Hub",
    description: "Next-generation e-commerce platform with advanced analytics and personalization algorithms.",
    category: "Full-Stack",
    tech: ["Next.js", "Node.js", "PostgreSQL", "AWS"],
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=400&fit=crop",
    status: "In Development"
  },
  {
    id: 3,
    title: "HoloSpace VR Experience",
    description: "Immersive virtual reality workspace for collaborative design and 3D modeling.",
    category: "VR/AR",
    tech: ["Unity", "C#", "WebXR", "Three.js"],
    image: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=600&h=400&fit=crop",
    status: "Prototype"
  },
  {
    id: 4,
    title: "CryptoFlow Dashboard",
    description: "Real-time cryptocurrency analytics dashboard with predictive modeling and portfolio management.",
    category: "Fintech",
    tech: ["Vue.js", "D3.js", "Python", "Blockchain"],
    image: "https://images.unsplash.com/photo-1605792657660-596af9009e82?w=600&h=400&fit=crop",
    status: "Live"
  }
];

const ProjectShowcase = () => {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  return (
    <section className="py-32 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="font-heading text-5xl font-bold mb-6">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="font-body text-xl text-muted-foreground max-w-2xl mx-auto">
            Cutting-edge solutions that bridge imagination and reality
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projects.map((project) => (
            <Card 
              key={project.id}
              className={`
                group relative overflow-hidden bg-card backdrop-blur-sm border-primary/20
                transition-all duration-500 hover:border-primary hover:shadow-glow hover:bg-card/80
                ${hoveredProject === project.id ? 'scale-[1.02] border-primary shadow-glow' : ''}
              `}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              <CardContent className="p-0">
                {/* Project Image */}
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent"></div>
                  
                  {/* Status badge */}
                  <div className="absolute top-4 right-4">
                    <Badge 
                      variant={project.status === 'Live' ? 'default' : 'secondary'}
                      className={`
                        ${project.status === 'Live' ? 'bg-success text-success-foreground' : ''}
                        ${project.status === 'In Development' ? 'bg-warning text-warning-foreground' : ''}
                        ${project.status === 'Prototype' ? 'bg-primary text-primary-foreground' : ''}
                      `}
                    >
                      {project.status}
                    </Badge>
                  </div>

                  {/* Hover overlay */}
                  <div className={`
                    absolute inset-0 bg-primary/10 backdrop-blur-sm flex items-center justify-center
                    transition-opacity duration-300
                    ${hoveredProject === project.id ? 'opacity-100' : 'opacity-0'}
                  `}>
                    <div className="flex gap-4">
                      <Button size="sm" variant="outline" className="bg-background/80 border-primary/50 hover:bg-primary hover:text-primary-foreground">
                        <Github className="w-4 h-4 mr-2" />
                        Code
                      </Button>
                      <Button size="sm" className="bg-primary hover:bg-primary-glow shadow-glow">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Live Demo
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Project Info */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <Badge variant="outline" className="border-accent text-accent">
                      {project.category}
                    </Badge>
                  </div>

                  <h3 className="font-heading text-xl font-semibold mb-3 text-foreground">
                    {project.title}
                  </h3>

                  <p className="font-body text-muted-foreground mb-4 line-clamp-2">
                    {project.description}
                  </p>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech) => (
                      <Badge 
                        key={tech} 
                        variant="secondary" 
                        className="text-xs bg-secondary/50 text-secondary-foreground"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  {/* Learn more */}
                  <Button 
                    variant="ghost" 
                    className="w-full group hover:bg-primary/10 hover:text-primary"
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View all projects */}
        <div className="text-center mt-16">
          <Button size="lg" variant="outline" className="border-primary/50 hover:bg-primary/10 hover:border-primary">
            View All Projects
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProjectShowcase;