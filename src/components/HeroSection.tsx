import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { ArrowRight, Play, Download, Zap, BarChart3, Shield } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-br from-background via-background to-muted/30 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      
      {/* Hero Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-fade-in">
            <div className="flex justify-center lg:justify-start mb-6">
              <img 
                src="/lovable-uploads/f5894228-21ba-43ee-a293-d9990becd069.png" 
                alt="DS Energize Logo" 
                className="w-24 h-24 object-contain"
              />
            </div>
            <div className="space-y-4">
              <Badge variant="secondary" className="px-3 py-1 text-sm font-medium">
                <Zap className="w-3 h-3 mr-1" />
                Industry Leading Technology
              </Badge>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold leading-tight">
                <span className="text-foreground">Unleashing the</span>
                <br />
                <span className="bg-gradient-hero bg-clip-text text-transparent">
                  Future of Energy
                </span>
              </h1>
              
              <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl">
                Revolutionizing energy management with cutting-edge data logging, 
                real-time monitoring, and advanced IoT analytics for solar projects of all sizes.
              </p>
            </div>

            {/* Key Benefits */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex items-center space-x-2 text-sm">
                <div className="w-8 h-8 bg-dse-orange/10 rounded-full flex items-center justify-center">
                  <BarChart3 className="w-4 h-4 text-dse-orange" />
                </div>
                <span className="font-medium">Real-time Analytics</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <div className="w-8 h-8 bg-dse-blue/10 rounded-full flex items-center justify-center">
                  <Zap className="w-4 h-4 text-dse-blue" />
                </div>
                <span className="font-medium">IoT Monitoring</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <div className="w-8 h-8 bg-dse-green/10 rounded-full flex items-center justify-center">
                  <Shield className="w-4 h-4 text-dse-green" />
                </div>
                <span className="font-medium">Asset Protection</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                asChild 
                size="lg" 
                className="shadow-orange group"
              >
                <Link to="/contact">
                  Request Demo
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              
              <Button 
                asChild 
                variant="outline" 
                size="lg"
                className="group"
              >
                <Link to="/resources/brochures">
                  <Download className="w-4 h-4 mr-2" />
                  Download Brochure
                </Link>
              </Button>
              
              <Button 
                variant="ghost" 
                size="lg"
                className="group hidden sm:flex"
              >
                <Play className="w-4 h-4 mr-2" />
                Watch Demo
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="pt-8 border-t border-border/40">
              <p className="text-sm text-muted-foreground mb-4">Trusted by industry leaders</p>
              <div className="flex flex-wrap items-center gap-6 text-muted-foreground">
                <div className="font-semibold text-sm">Tata Power</div>
                <div className="font-semibold text-sm">Adani Green</div>
                <div className="font-semibold text-sm">Sterling & Wilson</div>
                <div className="font-semibold text-sm">NTPC</div>
                <div className="font-semibold text-sm">+50 More</div>
              </div>
            </div>
          </div>

          {/* Right Content - Hero Image */}
          <div className="relative animate-slide-in-right">
            <div className="relative">
              <img 
                src={heroImage} 
                alt="DS Energize Solar Monitoring Technology" 
                className="w-full h-auto rounded-2xl shadow-elegant"
              />
              
              {/* Floating Cards */}
              <div className="absolute -top-4 -left-4 bg-card border border-border/40 rounded-xl p-4 shadow-elegant animate-float">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-success rounded-full animate-pulse-tech"></div>
                  <span className="text-sm font-medium">Live Monitoring</span>
                </div>
                <p className="text-2xl font-bold text-success mt-1">99.9%</p>
                <p className="text-xs text-muted-foreground">Uptime</p>
              </div>
              
              <div className="absolute -bottom-4 -right-4 bg-card border border-border/40 rounded-xl p-4 shadow-elegant animate-float" style={{ animationDelay: '1s' }}>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-primary rounded-full animate-pulse-tech"></div>
                  <span className="text-sm font-medium">Energy Saved</span>
                </div>
                <p className="text-2xl font-bold text-primary mt-1">2.5 GWh</p>
                <p className="text-xs text-muted-foreground">This Month</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Background Decorative Elements */}
      <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-gradient-tech opacity-10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 left-1/4 w-48 h-48 bg-gradient-eco opacity-10 rounded-full blur-3xl"></div>
    </section>
  );
};

export default HeroSection;