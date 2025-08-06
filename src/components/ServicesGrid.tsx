import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { 
  MonitorSpeaker, 
  BarChart3, 
  Database, 
  Users, 
  Battery, 
  Satellite,
  ArrowRight,
  Sparkles,
  TrendingUp,
  Shield
} from "lucide-react";

const ServicesGrid = () => {
  const services = [
    {
      icon: MonitorSpeaker,
      title: "Smart Monitoring",
      description: "Real-time IoT monitoring for all solar installations with instant alerts and diagnostics",
      features: ["24/7 Real-time tracking", "Instant fault detection", "Performance optimization"],
      color: "dse-orange",
      gradient: "gradient-primary",
      badge: "Most Popular"
    },
    {
      icon: BarChart3,
      title: "Data Analytics",
      description: "Advanced analytics platform with predictive insights and performance forecasting",
      features: ["Predictive analytics", "Custom dashboards", "Performance benchmarking"],
      color: "dse-blue",
      gradient: "gradient-tech",
      badge: "Enterprise"
    },
    {
      icon: Database,
      title: "SCADA/Cloud PLC",
      description: "Industrial-grade control systems with cloud integration and remote access",
      features: ["Cloud connectivity", "Remote control", "Industrial protocols"],
      color: "dse-green",
      gradient: "gradient-eco",
      badge: "Industrial"
    },
    {
      icon: Users,
      title: "End-to-End Consulting",
      description: "Complete project lifecycle support from planning to commissioning and beyond",
      features: ["Project planning", "Technical consulting", "Commissioning support"],
      color: "dse-orange",
      gradient: "gradient-primary",
      badge: "Full Service"
    },
    {
      icon: Satellite,
      title: "Weather Monitoring",
      description: "Integrated weather stations for accurate performance correlation and forecasting",
      features: ["Meteorological data", "Irradiance monitoring", "Weather forecasting"],
      color: "dse-blue",
      gradient: "gradient-tech",
      badge: "Precision"
    },
    {
      icon: Battery,
      title: "Asset Management",
      description: "Comprehensive asset lifecycle management with maintenance scheduling and reporting",
      features: ["Asset tracking", "Maintenance planning", "Warranty management"],
      color: "dse-green",
      gradient: "gradient-eco",
      badge: "Complete"
    }
  ];

  const getIconColor = (color: string) => {
    switch (color) {
      case 'dse-orange': return 'text-dse-orange';
      case 'dse-blue': return 'text-dse-blue';
      case 'dse-green': return 'text-dse-green';
      default: return 'text-primary';
    }
  };

  const getBadgeVariant = (badge: string) => {
    switch (badge) {
      case 'Most Popular': return 'default';
      case 'Enterprise': return 'secondary';
      case 'Industrial': return 'outline';
      case 'Full Service': return 'default';
      case 'Precision': return 'secondary';
      case 'Complete': return 'outline';
      default: return 'secondary';
    }
  };

  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <Badge variant="secondary" className="px-3 py-1">
            <Sparkles className="w-3 h-3 mr-1" />
            Core Offerings
          </Badge>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold">
            Comprehensive Solar Solutions
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            From smart monitoring to advanced analytics, we provide end-to-end solutions 
            that optimize your solar investment and maximize energy output.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <Card 
                key={service.title} 
                className="group hover:shadow-elegant transition-all duration-500 hover:-translate-y-2 border-border/40 bg-card/50 backdrop-blur"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardHeader className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div className={`w-12 h-12 bg-${service.gradient} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <IconComponent className={`w-6 h-6 text-white`} />
                    </div>
                    <Badge variant={getBadgeVariant(service.badge)} className="text-xs">
                      {service.badge}
                    </Badge>
                  </div>
                  
                  <div>
                    <CardTitle className="text-xl font-heading group-hover:text-primary transition-colors">
                      {service.title}
                    </CardTitle>
                    <CardDescription className="mt-2 leading-relaxed">
                      {service.description}
                    </CardDescription>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  {/* Features List */}
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm text-muted-foreground">
                        <div className={`w-1.5 h-1.5 ${getIconColor(service.color)} rounded-full mr-3 flex-shrink-0`}></div>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <Button 
                    asChild 
                    variant="ghost" 
                    className="w-full justify-between group-hover:bg-primary/5 transition-colors"
                  >
                    <Link to={`/solutions/${service.title.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}>
                      Learn More
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center space-x-2 text-sm text-muted-foreground mb-4">
            <TrendingUp className="w-4 h-4" />
            <span>Increase efficiency by up to 25% with our integrated solutions</span>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="shadow-orange">
              <Link to="/contact">
                Get Custom Solution
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
            
            <Button asChild variant="outline" size="lg">
              <Link to="/solutions">
                View All Solutions
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;