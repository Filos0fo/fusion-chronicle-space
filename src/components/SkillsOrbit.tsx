import { useState } from "react";
import { Code2, Palette, Brain, Rocket, Database, Globe } from "lucide-react";

const skills = [
  { 
    category: "Technical", 
    icon: Code2, 
    items: ["React", "TypeScript", "Node.js", "Python", "AI/ML"],
    color: "primary"
  },
  { 
    category: "Creative", 
    icon: Palette, 
    items: ["UI/UX Design", "Brand Strategy", "Visual Design", "Prototyping"],
    color: "accent"
  },
  { 
    category: "Strategic", 
    icon: Brain, 
    items: ["Product Strategy", "User Research", "Analytics", "Growth"],
    color: "primary-glow"
  },
  { 
    category: "Innovation", 
    icon: Rocket, 
    items: ["Emerging Tech", "AR/VR", "Blockchain", "IoT"],
    color: "accent"
  },
  { 
    category: "Data", 
    icon: Database, 
    items: ["Data Science", "Machine Learning", "Analytics", "Visualization"],
    color: "primary"
  },
  { 
    category: "Digital", 
    icon: Globe, 
    items: ["Web3", "Cloud Computing", "DevOps", "Cybersecurity"],
    color: "primary-glow"
  }
];

const SkillsOrbit = () => {
  const [selectedSkill, setSelectedSkill] = useState<number | null>(null);

  return (
    <section className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="font-heading text-5xl font-bold mb-6">
            <span className="text-gradient">Skill Matrix</span>
          </h2>
          <p className="font-body text-xl text-muted-foreground max-w-2xl mx-auto">
            Interactive constellation of capabilities spanning the digital frontier
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Central hub */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
            <div className="w-32 h-32 bg-card border-2 border-primary/30 rounded-full flex items-center justify-center backdrop-blur-sm">
              <div className="w-20 h-20 bg-holographic rounded-full flex items-center justify-center">
                <span className="font-heading text-lg font-bold text-primary-foreground">Core</span>
              </div>
            </div>
          </div>

          {/* Skill orbs */}
          <div className="relative w-full h-96">
            {skills.map((skill, index) => {
              const angle = (index * 60) * (Math.PI / 180); // 60 degrees apart
              const radius = 180;
              const x = Math.cos(angle) * radius + 50; // 50% center
              const y = Math.sin(angle) * radius + 50; // 50% center

              return (
                <div
                  key={skill.category}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
                  style={{
                    left: `${x}%`,
                    top: `${y}%`,
                    animationDelay: `${index * 0.5}s`
                  }}
                  onMouseEnter={() => setSelectedSkill(index)}
                  onMouseLeave={() => setSelectedSkill(null)}
                >
                  {/* Connecting line */}
                  <div 
                    className="absolute w-px bg-gradient-to-r from-primary/20 to-transparent origin-center z-0"
                    style={{
                      height: `${radius}px`,
                      transform: `rotate(${angle + Math.PI}rad)`,
                      top: '50%',
                      left: '50%',
                      transformOrigin: `0 0`
                    }}
                  ></div>

                  {/* Skill orb */}
                  <div className={`
                    relative z-10 w-24 h-24 bg-card backdrop-blur-sm border-2 rounded-full flex items-center justify-center
                    transition-all duration-300 hover:scale-110 group-hover:shadow-glow
                    ${selectedSkill === index ? 'border-primary shadow-intense scale-110 bg-primary/10' : 'border-primary/30 hover:border-primary/50'}
                  `}>
                    <skill.icon className={`
                      w-8 h-8 transition-colors duration-300
                      ${selectedSkill === index ? 'text-primary' : 'text-muted-foreground'}
                    `} />
                  </div>

                  {/* Skill label */}
                  <div className="absolute top-full mt-4 left-1/2 transform -translate-x-1/2 text-center">
                    <p className="font-heading text-sm font-semibold text-foreground mb-1">
                      {skill.category}
                    </p>
                    <div className={`
                      transition-all duration-300 overflow-hidden
                      ${selectedSkill === index ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}
                    `}>
                      <div className="bg-card/80 backdrop-blur-sm rounded-lg p-3 border border-primary/20">
                        {skill.items.map((item, i) => (
                          <p key={i} className="font-body text-xs text-muted-foreground">
                            {item}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Legend */}
        <div className="text-center mt-20">
          <p className="font-body text-sm text-muted-foreground">
            Hover over any skill constellation to explore capabilities
          </p>
        </div>
      </div>
    </section>
  );
};

export default SkillsOrbit;