import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock,
  MessageSquare,
  Calendar,
  Download,
  ArrowRight,
  CheckCircle
} from "lucide-react";

const Contact = () => {
  const contactMethods = [
    {
      icon: MessageSquare,
      title: "Sales Inquiry",
      description: "Get custom quotes and solution recommendations",
      action: "Contact Sales",
      details: "sales@dsenergize.com",
      gradient: "gradient-primary"
    },
    {
      icon: Phone,
      title: "Technical Support",
      description: "24/7 support for existing customers",
      action: "Get Support",
      details: "+91 (011) 2345-6789",
      gradient: "gradient-tech"
    },
    {
      icon: Calendar,
      title: "Schedule Demo",
      description: "See our platform in action",
      action: "Book Demo",
      details: "30-minute live demonstration",
      gradient: "gradient-eco"
    }
  ];

  const offices = [
    {
      city: "New Delhi",
      type: "Headquarters",
      address: "Sector 62, Noida, Uttar Pradesh 201309",
      phone: "+91 (011) 2345-6789",
      email: "delhi@dsenergize.com"
    },
    {
      city: "Mumbai",
      type: "Regional Office",
      address: "Bandra Kurla Complex, Mumbai 400051",
      phone: "+91 (022) 1234-5678",
      email: "mumbai@dsenergize.com"
    },
    {
      city: "Bangalore",
      type: "Technical Center",
      address: "Electronic City, Bangalore 560100",
      phone: "+91 (080) 9876-5432",
      email: "bangalore@dsenergize.com"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main>
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-background via-muted/30 to-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-6 mb-12">
              <Badge variant="secondary" className="px-3 py-1">
                <Mail className="w-3 h-3 mr-1" />
                Get In Touch
              </Badge>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold">
                Let's Discuss Your
                <span className="bg-gradient-hero bg-clip-text text-transparent block">
                  Solar Project
                </span>
              </h1>
              
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Ready to optimize your solar operations? Our experts are here to help you 
                find the perfect monitoring and analytics solution for your needs.
              </p>
            </div>

            {/* Contact Methods */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
              {contactMethods.map((method, index) => {
                const IconComponent = method.icon;
                return (
                  <Card key={method.title} className="border-border/40 bg-card/50 backdrop-blur hover:shadow-elegant transition-all duration-300 group">
                    <CardContent className="p-6 text-center">
                      <div className={`w-16 h-16 bg-${method.gradient} rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                        <IconComponent className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="font-heading font-semibold text-lg mb-2">{method.title}</h3>
                      <p className="text-muted-foreground text-sm mb-4">{method.description}</p>
                      <p className="text-foreground font-medium text-sm mb-4">{method.details}</p>
                      <Button variant="ghost" className="group-hover:bg-primary/5">
                        {method.action}
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Contact Form & Info */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <Card className="border-border/40 bg-card/50 backdrop-blur">
                <CardHeader>
                  <CardTitle className="text-2xl font-heading">Send us a Message</CardTitle>
                  <p className="text-muted-foreground">
                    Fill out the form below and we'll get back to you within 24 hours.
                  </p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name</Label>
                      <Input id="firstName" placeholder="Enter your first name" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input id="lastName" placeholder="Enter your last name" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" type="email" placeholder="your.email@company.com" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" type="tel" placeholder="+91 98765 43210" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="company">Company</Label>
                    <Input id="company" placeholder="Your company name" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="projectType">Project Type</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select project type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="residential">Residential Solar</SelectItem>
                        <SelectItem value="commercial">Commercial Solar</SelectItem>
                        <SelectItem value="industrial">Industrial Solar</SelectItem>
                        <SelectItem value="utility">Utility Scale</SelectItem>
                        <SelectItem value="om">O&M Services</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="capacity">Project Capacity (MW)</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select capacity range" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="under-1">Under 1 MW</SelectItem>
                        <SelectItem value="1-10">1-10 MW</SelectItem>
                        <SelectItem value="10-50">10-50 MW</SelectItem>
                        <SelectItem value="50-100">50-100 MW</SelectItem>
                        <SelectItem value="over-100">Over 100 MW</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea 
                      id="message" 
                      placeholder="Tell us about your project requirements..."
                      className="min-h-[120px]"
                    />
                  </div>

                  <Button className="w-full shadow-orange">
                    Send Message
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>

                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-success" />
                    <span>We'll respond within 24 hours</span>
                  </div>
                </CardContent>
              </Card>

              {/* Contact Information */}
              <div className="space-y-8">
                {/* Office Hours */}
                <Card className="border-border/40 bg-card/50 backdrop-blur">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="w-10 h-10 bg-gradient-hero rounded-lg flex items-center justify-center">
                        <Clock className="w-5 h-5 text-white" />
                      </div>
                      <h3 className="font-heading font-semibold text-lg">Business Hours</h3>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Monday - Friday</span>
                        <span className="font-medium">9:00 AM - 6:00 PM IST</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Saturday</span>
                        <span className="font-medium">10:00 AM - 4:00 PM IST</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Sunday</span>
                        <span className="font-medium">Closed</span>
                      </div>
                      <div className="pt-2 border-t border-border/40">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Emergency Support</span>
                          <span className="font-medium text-success">24/7 Available</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Quick Actions */}
                <Card className="border-border/40 bg-card/50 backdrop-blur">
                  <CardContent className="p-6">
                    <h3 className="font-heading font-semibold text-lg mb-4">Quick Actions</h3>
                    <div className="space-y-3">
                      <Button variant="outline" className="w-full justify-between">
                        <span className="flex items-center">
                          <Download className="w-4 h-4 mr-2" />
                          Download Brochure
                        </span>
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                      
                      <Button variant="outline" className="w-full justify-between">
                        <span className="flex items-center">
                          <Calendar className="w-4 h-4 mr-2" />
                          Schedule Demo
                        </span>
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                      
                      <Button variant="outline" className="w-full justify-between">
                        <span className="flex items-center">
                          <Phone className="w-4 h-4 mr-2" />
                          Request Callback
                        </span>
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Office Locations */}
                <div className="space-y-4">
                  <h3 className="font-heading font-semibold text-lg">Our Offices</h3>
                  {offices.map((office, index) => (
                    <Card key={office.city} className="border-border/40 bg-card/50 backdrop-blur">
                      <CardContent className="p-4">
                        <div className="flex items-start space-x-3">
                          <div className="w-8 h-8 bg-gradient-hero rounded-lg flex items-center justify-center flex-shrink-0">
                            <MapPin className="w-4 h-4 text-white" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-1">
                              <h4 className="font-medium">{office.city}</h4>
                              <Badge variant="outline" className="text-xs">{office.type}</Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mb-2">{office.address}</p>
                            <div className="space-y-1 text-xs">
                              <div className="flex items-center space-x-2">
                                <Phone className="w-3 h-3" />
                                <span>{office.phone}</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Mail className="w-3 h-3" />
                                <span>{office.email}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Contact;