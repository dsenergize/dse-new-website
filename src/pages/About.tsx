import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  Target, 
  Eye, 
  Heart, 
  Users, 
  TrendingUp, 
  Award,
  Lightbulb,
  Shield,
  Handshake,
  ArrowRight
} from "lucide-react";

const About = () => {
  const values = [
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "Continuous innovation in IoT, data analytics, and clean energy technology"
    },
    {
      icon: Shield,
      title: "Reliability",
      description: "99.9% system uptime and robust, enterprise-grade monitoring solutions"
    },
    {
      icon: Heart,
      title: "Customer Support",
      description: "24/7 dedicated support with actionable insights and proactive maintenance"
    },
    {
      icon: Handshake,
      title: "Partnership",
      description: "Long-term partnerships built on trust, transparency, and mutual success"
    }
  ];

  const leadership = [
    {
      name: "Dr. Rajesh Sharma",
      position: "CEO & Founder",
      background: "Former IIT Professor, 20+ years in renewable energy",
      expertise: "Solar technology, IoT systems"
    },
    {
      name: "Priya Patel",
      position: "CTO",
      background: "Ex-Microsoft, Data analytics expert",
      expertise: "AI/ML, Cloud architecture"
    },
    {
      name: "Amit Kumar",
      position: "VP Engineering",
      background: "15+ years in embedded systems",
      expertise: "Hardware design, IoT protocols"
    },
    {
      name: "Sarah Johnson",
      position: "Head of Operations",
      background: "Former project manager at Tata Power",
      expertise: "Operations, Project management"
    }
  ];

  const milestones = [
    {
      year: "2018",
      title: "Company Founded",
      description: "Established by engineering experts with vision for smart energy"
    },
    {
      year: "2019",
      title: "First Major Deployment",
      description: "Successfully deployed monitoring for 50MW solar plant"
    },
    {
      year: "2021",
      title: "IoT Platform Launch",
      description: "Launched comprehensive IoT monitoring platform"
    },
    {
      year: "2023",
      title: "AI Analytics Integration",
      description: "Integrated predictive analytics and AI-driven insights"
    },
    {
      year: "2024",
      title: "Global Expansion",
      description: "Expanded operations internationally with 500+ projects"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main>
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-background via-muted/30 to-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-6">
              <Badge variant="secondary" className="px-3 py-1">
                <Users className="w-3 h-3 mr-1" />
                About DS Energize
              </Badge>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold">
                Engineering the
                <span className="bg-gradient-hero bg-clip-text text-transparent block">
                  Future of Clean Energy
                </span>
              </h1>
              
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Founded by engineers for engineers, DS Energize is revolutionizing solar energy 
                management through advanced IoT monitoring, data analytics, and precision asset management.
              </p>
            </div>
          </div>
        </section>

        {/* Mission, Vision, Values */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
              {/* Mission */}
              <Card className="border-border/40 bg-gradient-primary text-white">
                <CardHeader>
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-4">
                    <Target className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="text-2xl font-heading text-white">Our Mission</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-white/90 leading-relaxed">
                    To optimize clean energy management through innovative IoT solutions, 
                    advanced analytics, and comprehensive monitoring that maximizes efficiency 
                    and accelerates the global transition to sustainable energy.
                  </p>
                </CardContent>
              </Card>

              {/* Vision */}
              <Card className="border-border/40 bg-gradient-tech text-white">
                <CardHeader>
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-4">
                    <Eye className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="text-2xl font-heading text-white">Our Vision</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-white/90 leading-relaxed">
                    To become the global leader in intelligent solar monitoring, consultancy, 
                    and manufacturing, powering a sustainable future through cutting-edge 
                    technology and unparalleled customer support.
                  </p>
                </CardContent>
              </Card>

              {/* Impact */}
              <Card className="border-border/40 bg-gradient-eco text-white">
                <CardHeader>
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-4">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="text-2xl font-heading text-white">Our Impact</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-white/90 leading-relaxed">
                    Over 2.5 GW of solar capacity monitored, 500+ successful deployments, 
                    and 25% average efficiency improvements for our clients across 
                    residential, commercial, and industrial sectors.
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Core Values */}
            <div className="space-y-12">
              <div className="text-center">
                <h2 className="text-3xl sm:text-4xl font-heading font-bold mb-4">
                  Our Core Values
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  The principles that guide our innovation, partnerships, and commitment 
                  to sustainable energy solutions.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {values.map((value, index) => {
                  const IconComponent = value.icon;
                  return (
                    <Card key={value.title} className="border-border/40 bg-card/50 backdrop-blur text-center hover:shadow-elegant transition-all duration-300">
                      <CardContent className="p-6">
                        <div className="w-16 h-16 bg-gradient-hero rounded-xl flex items-center justify-center mx-auto mb-4">
                          <IconComponent className="w-8 h-8 text-white" />
                        </div>
                        <h3 className="font-heading font-semibold text-lg mb-2">{value.title}</h3>
                        <p className="text-muted-foreground text-sm leading-relaxed">{value.description}</p>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Leadership Team */}
        <section className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-heading font-bold mb-4">
                Leadership Team
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Meet the experienced engineers and industry experts driving 
                innovation in clean energy technology.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {leadership.map((leader, index) => (
                <Card key={leader.name} className="border-border/40 bg-card/50 backdrop-blur hover:shadow-elegant transition-all duration-300">
                  <CardContent className="p-6 text-center">
                    <div className="w-20 h-20 bg-gradient-hero rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-white font-bold text-lg">
                        {leader.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <h3 className="font-heading font-semibold text-lg mb-1">{leader.name}</h3>
                    <p className="text-primary font-medium text-sm mb-3">{leader.position}</p>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-2">{leader.background}</p>
                    <p className="text-xs text-muted-foreground">
                      <strong>Expertise:</strong> {leader.expertise}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Company Timeline */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-heading font-bold mb-4">
                Our Journey
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                From a startup vision to industry leadership - key milestones 
                in our mission to revolutionize clean energy management.
              </p>
            </div>

            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div key={milestone.year} className="flex flex-col lg:flex-row items-start lg:items-center gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-20 h-20 bg-gradient-hero rounded-xl flex items-center justify-center">
                      <span className="text-white font-bold text-lg">{milestone.year}</span>
                    </div>
                  </div>
                  <Card className="flex-1 border-border/40 bg-card/50 backdrop-blur">
                    <CardContent className="p-6">
                      <h3 className="font-heading font-semibold text-xl mb-2">{milestone.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{milestone.description}</p>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-br from-muted/30 to-background">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="space-y-6">
              <Badge variant="secondary" className="px-3 py-1">
                <Award className="w-3 h-3 mr-1" />
                Join Our Mission
              </Badge>
              
              <h2 className="text-3xl sm:text-4xl font-heading font-bold">
                Ready to Transform Your Solar Operations?
              </h2>
              
              <p className="text-xl text-muted-foreground leading-relaxed">
                Partner with DS Energize and leverage our expertise, innovation, 
                and proven track record to optimize your solar investments.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" className="shadow-orange">
                  <Link to="/contact">
                    Start Your Project
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
                
                <Button asChild variant="outline" size="lg">
                  <Link to="/careers">
                    Join Our Team
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default About;