import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { ArrowRight, Download, Calendar, Phone, Mail, CheckCircle } from "lucide-react";

const CTASection = () => {
  const benefits = [
    "Free consultation with solar experts",
    "Custom solution design",
    "ROI analysis and projections",
    "Implementation roadmap"
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-background via-muted/30 to-background relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-tech opacity-5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-eco opacity-5 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <Badge variant="secondary" className="px-3 py-1">
                <CheckCircle className="w-3 h-3 mr-1" />
                Ready to Get Started?
              </Badge>
              
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold leading-tight">
                Transform Your Solar Operations
                <span className="bg-gradient-hero bg-clip-text text-transparent block">
                  Today
                </span>
              </h2>
              
              <p className="text-xl text-muted-foreground leading-relaxed">
                Join the growing number of solar professionals who trust DS Energize 
                for cutting-edge monitoring, analytics, and asset management solutions.
              </p>
            </div>

            {/* Benefits List */}
            <div className="space-y-3">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="w-5 h-5 bg-success/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-3 h-3 text-success" />
                  </div>
                  <span className="text-foreground">{benefit}</span>
                </div>
              ))}
            </div>

            {/* Primary CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="shadow-orange group">
                <Link to="/contact">
                  Request Demo
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              
              <Button asChild variant="outline" size="lg">
                <Link to="/pricing">
                  View Pricing Plans
                </Link>
              </Button>
            </div>

            {/* Contact Info */}
            <div className="pt-6 border-t border-border/40">
              <p className="text-sm text-muted-foreground mb-3">
                Prefer to speak with someone directly?
              </p>
              <div className="flex flex-col sm:flex-row gap-4 text-sm">
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4 text-primary" />
                  <span className="text-foreground">+91 (011) 2345-6789</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="w-4 h-4 text-primary" />
                  <span className="text-foreground">sales@dsenergize.com</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content - Action Cards */}
          <div className="space-y-6">
            {/* Demo Card */}
            <Card className="border-border/40 bg-card/80 backdrop-blur hover:shadow-elegant transition-all duration-300 group">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-hero rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Calendar className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-heading font-semibold text-lg mb-2">
                      Schedule a Live Demo
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4">
                      See our platform in action with a personalized demonstration 
                      tailored to your specific requirements.
                    </p>
                    <Button asChild variant="ghost" className="p-0 h-auto">
                      <Link to="/demo" className="text-primary hover:text-primary/80">
                        Book Demo Call →
                      </Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Download Card */}
            <Card className="border-border/40 bg-card/80 backdrop-blur hover:shadow-elegant transition-all duration-300 group">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-tech rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Download className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-heading font-semibold text-lg mb-2">
                      Download Resources
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4">
                      Access comprehensive brochures, technical specifications, 
                      and case studies to learn more about our solutions.
                    </p>
                    <Button asChild variant="ghost" className="p-0 h-auto">
                      <Link to="/resources" className="text-accent hover:text-accent/80">
                        Browse Resources →
                      </Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Pricing Card */}
            <Card className="border-border/40 bg-card/80 backdrop-blur hover:shadow-elegant transition-all duration-300 group">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-eco rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <CheckCircle className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-heading font-semibold text-lg mb-2">
                      Get Custom Quote
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4">
                      Receive a tailored pricing proposal based on your project 
                      size, requirements, and specific use case.
                    </p>
                    <Button asChild variant="ghost" className="p-0 h-auto">
                      <Link to="/contact" className="text-success hover:text-success/80">
                        Request Quote →
                      </Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;