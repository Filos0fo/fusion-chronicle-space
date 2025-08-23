import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Send, MapPin, Phone, Mail, Calendar, Loader2 } from "lucide-react";
import { useContactForm } from "@/hooks/useContactForm";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    project: "",
    message: ""
  });
  
  const { submitContact, isSubmitting } = useContactForm();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = await submitContact(formData);
    
    if (result.success) {
      setFormData({
        name: "",
        email: "",
        project: "",
        message: ""
      });
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section className="py-32 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="font-heading text-5xl font-bold mb-6">
            <span className="text-gradient">Let's Build</span> Together
          </h2>
          <p className="font-body text-xl text-muted-foreground max-w-2xl mx-auto">
            Ready to turn your vision into a future-ready digital experience?
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="bg-card/50 backdrop-blur-sm border-primary/20 shadow-subtle">
            <CardHeader>
              <CardTitle className="font-heading text-2xl text-gradient">
                Start a Conversation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-foreground font-medium">
                      Name
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="bg-background/50 border-border focus:border-primary focus:ring-primary/20"
                      placeholder="Your name"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-foreground font-medium">
                      Email
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="bg-background/50 border-border focus:border-primary focus:ring-primary/20"
                      placeholder="your@email.com"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="project" className="text-foreground font-medium">
                    Project Type
                  </Label>
                  <Input
                    id="project"
                    name="project"
                    value={formData.project}
                    onChange={handleChange}
                    className="bg-background/50 border-border focus:border-primary focus:ring-primary/20"
                    placeholder="Web App, Mobile App, Consultation, etc."
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-foreground font-medium">
                    Message
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className="bg-background/50 border-border focus:border-primary focus:ring-primary/20 min-h-32"
                    placeholder="Tell me about your project, goals, and timeline..."
                    required
                  />
                </div>

                <Button 
                  type="submit" 
                  size="lg" 
                  disabled={isSubmitting}
                  className="w-full bg-primary hover:bg-primary-glow shadow-glow hover:shadow-intense transition-all duration-300 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  ) : (
                    <Send className="w-5 h-5 mr-2" />
                  )}
                  {isSubmitting ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Info & Quick Actions */}
          <div className="space-y-8">
            {/* Contact Info */}
            <Card className="bg-card/50 backdrop-blur-sm border-primary/20 shadow-subtle">
              <CardContent className="p-6">
                <h3 className="font-heading text-xl font-semibold mb-6 text-foreground">
                  Get in Touch
                </h3>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Mail className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Email</p>
                      <p className="text-muted-foreground">alex@fusionid.dev</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Phone className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Phone</p>
                      <p className="text-muted-foreground">+1 (555) 123-4567</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Location</p>
                      <p className="text-muted-foreground">San Francisco, CA</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="bg-card/50 backdrop-blur-sm border-primary/20 shadow-subtle">
              <CardContent className="p-6">
                <h3 className="font-heading text-xl font-semibold mb-6 text-foreground">
                  Quick Actions
                </h3>
                
                <div className="space-y-3">
                  <Button 
                    variant="outline" 
                    className="w-full justify-start border-primary/30 hover:border-primary hover:bg-primary/10"
                  >
                    <Calendar className="w-5 h-5 mr-3" />
                    Schedule a Call
                  </Button>
                  
                  <Button 
                    variant="outline" 
                    className="w-full justify-start border-primary/30 hover:border-primary hover:bg-primary/10"
                  >
                    <Mail className="w-5 h-5 mr-3" />
                    Download Resume
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Availability Status */}
            <Card className="bg-card/50 backdrop-blur-sm border-accent/20 shadow-subtle">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-3 h-3 bg-success rounded-full animate-pulse"></div>
                  <h3 className="font-heading text-lg font-semibold text-foreground">
                    Currently Available
                  </h3>
                </div>
                <p className="text-muted-foreground text-sm">
                  Open to new projects and collaborations. Typical response time: 24 hours.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;