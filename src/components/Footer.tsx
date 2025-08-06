import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { 
  Zap, 
  Mail, 
  Phone, 
  MapPin, 
  Facebook, 
  Twitter, 
  Linkedin, 
  Youtube,
  Download,
  FileText,
  Shield,
  Heart
} from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background border-t border-border/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Newsletter Section */}
        <div className="py-12 border-b border-border/40">
          <div className="max-w-xl mx-auto text-center">
            <h3 className="text-2xl font-heading font-semibold mb-4">
              Stay Updated with Clean Energy Insights
            </h3>
            <p className="text-muted-foreground mb-6">
              Get the latest updates on solar technology, IoT innovations, and industry trends
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Input 
                type="email" 
                placeholder="Enter your email address" 
                className="flex-1"
              />
              <Button variant="default" className="shadow-orange">
                <Mail className="w-4 h-4 mr-2" />
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <img 
                src="/lovable-uploads/6fbf48c1-7ed8-4c0c-a9b2-ab1bc02a40d3.png" 
                alt="DS Energize Logo" 
                className="w-8 h-8"
              />
              <span className="font-heading font-bold text-xl">DS Energize</span>
            </div>
            <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
              Revolutionizing clean energy with advanced IoT-based solar monitoring, 
              data analytics, and precision asset management for solar projects of all sizes.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center space-x-2 text-muted-foreground">
                <MapPin className="w-4 h-4" />
                <span>New Delhi, India</span>
              </div>
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Phone className="w-4 h-4" />
                <span>+91 (011) 2345-6789</span>
              </div>
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Mail className="w-4 h-4" />
                <span>info@dsenergize.com</span>
              </div>
            </div>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="font-heading font-semibold mb-4">Solutions</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/solutions/residential" className="text-muted-foreground hover:text-primary transition-colors">Residential Solar</Link></li>
              <li><Link to="/solutions/commercial" className="text-muted-foreground hover:text-primary transition-colors">Commercial Solar</Link></li>
              <li><Link to="/solutions/industrial" className="text-muted-foreground hover:text-primary transition-colors">Industrial Solar</Link></li>
              <li><Link to="/solutions/om-services" className="text-muted-foreground hover:text-primary transition-colors">O&M Services</Link></li>
              <li><Link to="/solutions/energy-storage" className="text-muted-foreground hover:text-primary transition-colors">Energy Storage</Link></li>
              <li><Link to="/solutions/remote-monitoring" className="text-muted-foreground hover:text-primary transition-colors">Remote Monitoring</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-heading font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/resources/case-studies" className="text-muted-foreground hover:text-primary transition-colors">Case Studies</Link></li>
              <li><Link to="/resources/brochures" className="text-muted-foreground hover:text-primary transition-colors">Brochures</Link></li>
              <li><Link to="/resources/whitepapers" className="text-muted-foreground hover:text-primary transition-colors">Whitepapers</Link></li>
              <li><Link to="/resources/downloads" className="text-muted-foreground hover:text-primary transition-colors">Downloads</Link></li>
              <li><Link to="/documentation" className="text-muted-foreground hover:text-primary transition-colors">Documentation</Link></li>
              <li><Link to="/support" className="text-muted-foreground hover:text-primary transition-colors">Support Center</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-heading font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="text-muted-foreground hover:text-primary transition-colors">About Us</Link></li>
              <li><Link to="/careers" className="text-muted-foreground hover:text-primary transition-colors">Careers</Link></li>
              <li><Link to="/media" className="text-muted-foreground hover:text-primary transition-colors">Media & Events</Link></li>
              <li><Link to="/blog" className="text-muted-foreground hover:text-primary transition-colors">Blog</Link></li>
              <li><Link to="/csr" className="text-muted-foreground hover:text-primary transition-colors">CSR & Outreach</Link></li>
              <li><Link to="/contact" className="text-muted-foreground hover:text-primary transition-colors">Contact Us</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="py-6 border-t border-border/40">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
            {/* Social Links */}
            <div className="flex items-center space-x-4">
              <span className="text-sm text-muted-foreground">Follow us:</span>
              <div className="flex space-x-3">
                <Button variant="ghost" size="sm" className="p-2">
                  <Facebook className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="sm" className="p-2">
                  <Twitter className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="sm" className="p-2">
                  <Linkedin className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="sm" className="p-2">
                  <Youtube className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Quick Links */}
            <div className="flex flex-wrap items-center gap-4 text-sm">
              <Link to="/privacy" className="text-muted-foreground hover:text-primary transition-colors flex items-center">
                <Shield className="w-3 h-3 mr-1" />
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-muted-foreground hover:text-primary transition-colors flex items-center">
                <FileText className="w-3 h-3 mr-1" />
                Terms of Service
              </Link>
              <Link to="/downloads" className="text-muted-foreground hover:text-primary transition-colors flex items-center">
                <Download className="w-3 h-3 mr-1" />
                Press Kit
              </Link>
            </div>
          </div>

          <Separator className="my-4" />

          <div className="flex flex-col lg:flex-row justify-between items-center text-sm text-muted-foreground">
            <div className="flex items-center space-x-1 mb-2 lg:mb-0">
              <span>&copy; {currentYear} DS Energize. All rights reserved.</span>
            </div>
            <div className="flex items-center space-x-1">
              <span>Made with</span>
              <Heart className="w-3 h-3 text-red-500" />
              <span>for a sustainable future</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;