import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail, ArrowDown } from "lucide-react";
import heroPortrait from "@/assets/hero-portrait.jpg";

const HeroSection = () => {
  const [displayText, setDisplayText] = useState("");
  const fullText = "Blending strategy, design, and code into future-ready experiences.";

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i < fullText.length) {
        setDisplayText(fullText.slice(0, i + 1));
        i++;
      } else {
        clearInterval(timer);
      }
    }, 100);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="min-h-screen relative flex items-center justify-center overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-aurora opacity-30"></div>
      <div className="absolute inset-0 bg-glow opacity-20 animate-glow-pulse"></div>
      
      {/* Floating orbs */}
      <div className="absolute top-20 left-20 w-32 h-32 bg-primary/20 rounded-full blur-xl animate-floating"></div>
      <div className="absolute bottom-40 right-20 w-24 h-24 bg-accent/20 rounded-full blur-xl animate-floating" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-1/2 left-10 w-16 h-16 bg-primary-glow/30 rounded-full blur-lg animate-floating" style={{ animationDelay: '4s' }}></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto text-center">
          {/* Main content */}
          <div className="flex flex-col lg:flex-row items-center gap-12">
            {/* Portrait */}
            <div className="relative">
              <div className="w-80 h-80 rounded-full overflow-hidden relative">
                <div className="absolute inset-0 holographic-border p-1 rounded-full">
                  <div className="w-full h-full rounded-full overflow-hidden">
                    <img 
                      src={heroPortrait} 
                      alt="Professional portrait"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
              
              {/* Orbiting elements */}
              <div className="absolute inset-0 animate-orbit">
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-2">
                  <div className="w-3 h-3 bg-primary rounded-full glow-effect"></div>
                </div>
              </div>
              <div className="absolute inset-0 animate-orbit" style={{ animationDuration: '15s', animationDirection: 'reverse' }}>
                <div className="absolute bottom-0 right-0 transform translate-x-2 translate-y-2">
                  <div className="w-2 h-2 bg-accent rounded-full glow-effect"></div>
                </div>
              </div>
            </div>

            {/* Text content */}
            <div className="flex-1 text-left">
              <h1 className="font-heading text-6xl lg:text-8xl font-bold mb-6">
                <span className="text-gradient">Alex</span>{" "}
                <span className="text-foreground">Chen</span>
              </h1>
              
              <h2 className="font-heading text-2xl lg:text-3xl font-light mb-8 text-muted-foreground">
                Future-Ready Digital Architect
              </h2>
              
              <div className="mb-12 h-16 flex items-center">
                <p className="font-body text-lg lg:text-xl text-muted-foreground">
                  {displayText}
                  <span className="animate-pulse text-primary">|</span>
                </p>
              </div>

              {/* Social links */}
              <div className="flex gap-4 mb-12">
                <Button variant="outline" size="lg" className="group border-primary/30 hover:border-primary hover:bg-primary/10 hover:shadow-glow transition-all duration-300">
                  <Github className="w-5 h-5 group-hover:text-primary transition-colors" />
                </Button>
                <Button variant="outline" size="lg" className="group border-primary/30 hover:border-primary hover:bg-primary/10 hover:shadow-glow transition-all duration-300">
                  <Linkedin className="w-5 h-5 group-hover:text-primary transition-colors" />
                </Button>
                <Button variant="outline" size="lg" className="group border-primary/30 hover:border-primary hover:bg-primary/10 hover:shadow-glow transition-all duration-300">
                  <Mail className="w-5 h-5 group-hover:text-primary transition-colors" />
                </Button>
              </div>

              {/* CTA Button */}
              <Button size="lg" className="group relative bg-primary hover:bg-primary-glow shadow-glow hover:shadow-intense transition-all duration-300 font-semibold">
                Explore My Work
                <ArrowDown className="w-5 h-5 ml-2 group-hover:translate-y-1 transition-transform duration-300" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-bounce"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;