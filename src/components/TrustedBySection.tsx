import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Quote, Star, TrendingUp } from "lucide-react";

const TrustedBySection = () => {
  const clients = [
    { name: "Tata Power", logo: "TP", sector: "Utility" },
    { name: "Adani Green", logo: "AG", sector: "Renewable" },
    { name: "Sterling & Wilson", logo: "SW", sector: "EPC" },
    { name: "NTPC Ltd", logo: "NL", sector: "Power" },
    { name: "ReNew Power", logo: "RP", sector: "Green Energy" },
    { name: "Azure Power", logo: "AP", sector: "Solar" },
    { name: "Hero Future", logo: "HF", sector: "Clean Energy" },
    { name: "Vikram Solar", logo: "VS", sector: "Manufacturing" }
  ];

  const testimonials = [
    {
      quote: "DS Energize's monitoring solution increased our plant efficiency by 23% and reduced downtime significantly.",
      author: "Rajesh Kumar",
      position: "Operations Head",
      company: "Major Solar Developer",
      rating: 5
    },
    {
      quote: "The real-time analytics and predictive maintenance features have been game-changing for our operations.",
      author: "Priya Sharma",
      position: "Technical Director",
      company: "Industrial Solar Client",
      rating: 5
    },
    {
      quote: "Outstanding support and innovative technology. DS Energize truly understands the solar industry.",
      author: "Amit Patel",
      position: "Project Manager",
      company: "Commercial Solar Client",
      rating: 5
    }
  ];

  const stats = [
    { value: "500+", label: "Projects Deployed", icon: TrendingUp },
    { value: "2.5 GW", label: "Capacity Monitored", icon: TrendingUp },
    { value: "99.9%", label: "System Uptime", icon: TrendingUp },
    { value: "25%", label: "Avg. Efficiency Gain", icon: TrendingUp }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Trusted By */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="px-3 py-1 mb-4">
            <Star className="w-3 h-3 mr-1" />
            Trusted Worldwide
          </Badge>
          
          <h2 className="text-2xl sm:text-3xl font-heading font-bold mb-8">
            Trusted by Industry Leaders
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-6">
            {clients.map((client, index) => (
              <div 
                key={client.name}
                className="group flex flex-col items-center space-y-2 p-4 rounded-xl hover:bg-muted/50 transition-colors"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="w-12 h-12 bg-gradient-to-br from-muted to-muted/50 rounded-xl flex items-center justify-center border border-border/40 group-hover:shadow-elegant transition-all">
                  <span className="font-bold text-foreground text-sm">{client.logo}</span>
                </div>
                <div className="text-center">
                  <p className="text-xs font-medium text-foreground">{client.name}</p>
                  <p className="text-xs text-muted-foreground">{client.sector}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <Card key={stat.label} className="text-center border-border/40 bg-card/50 backdrop-blur">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-gradient-hero rounded-xl flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-3xl font-bold text-foreground mb-1">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Testimonials */}
        <div className="space-y-8">
          <div className="text-center">
            <h3 className="text-2xl sm:text-3xl font-heading font-bold mb-4">
              What Our Clients Say
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Real feedback from industry professionals who trust DS Energize 
              for their solar monitoring and analytics needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card 
                key={index} 
                className="border-border/40 bg-card/50 backdrop-blur hover:shadow-elegant transition-all duration-300"
              >
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <Quote className="w-5 h-5 text-primary mr-2" />
                    <div className="flex space-x-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                      ))}
                    </div>
                  </div>
                  
                  <blockquote className="text-foreground mb-6 leading-relaxed">
                    "{testimonial.quote}"
                  </blockquote>
                  
                  <div className="border-t border-border/40 pt-4">
                    <p className="font-semibold text-foreground">{testimonial.author}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.position}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.company}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustedBySection;