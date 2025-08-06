import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Menu, X, ChevronDown, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const solutions = [
    { title: "Residential Solar", href: "/solutions/residential", description: "Smart monitoring for home solar systems" },
    { title: "Commercial Solar", href: "/solutions/commercial", description: "Advanced analytics for commercial installations" },
    { title: "Industrial Solar", href: "/solutions/industrial", description: "Enterprise-grade monitoring and management" },
    { title: "O&M Services", href: "/solutions/om-services", description: "Operations & maintenance solutions" },
    { title: "Energy Storage", href: "/solutions/energy-storage", description: "Battery and storage system monitoring" },
    { title: "Remote Monitoring", href: "/solutions/remote-monitoring", description: "Real-time IoT monitoring solutions" },
  ];

  const resources = [
    { title: "Case Studies", href: "/resources/case-studies", description: "Success stories and project highlights" },
    { title: "Brochures", href: "/resources/brochures", description: "Download product information" },
    { title: "Whitepapers", href: "/resources/whitepapers", description: "Technical documentation and insights" },
    { title: "Downloads", href: "/resources/downloads", description: "Software tools and utilities" },
  ];

  return (
    <nav className="bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 w-full border-b border-border/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2 group">
              <img 
                src="/lovable-uploads/6fbf48c1-7ed8-4c0c-a9b2-ab1bc02a40d3.png" 
                alt="DS Energize Logo" 
                className="w-8 h-8 group-hover:scale-110 transition-smooth"
              />
              <span className="font-heading font-bold text-xl text-foreground">
                DS Energize
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuLink
                    asChild
                    className={cn(
                      "font-medium transition-colors hover:text-primary",
                      isActive("/") ? "text-primary" : "text-foreground"
                    )}
                  >
                    <Link to="/">Home</Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuLink
                    asChild
                    className={cn(
                      "font-medium transition-colors hover:text-primary",
                      isActive("/about") ? "text-primary" : "text-foreground"
                    )}
                  >
                    <Link to="/about">About Us</Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger className="font-medium">Solutions</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                      {solutions.map((solution) => (
                        <li key={solution.title}>
                          <NavigationMenuLink asChild>
                            <Link
                              to={solution.href}
                              className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                            >
                              <div className="text-sm font-medium leading-none">{solution.title}</div>
                              <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                {solution.description}
                              </p>
                            </Link>
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger className="font-medium">Resources</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-1 lg:w-[600px]">
                      {resources.map((resource) => (
                        <li key={resource.title}>
                          <NavigationMenuLink asChild>
                            <Link
                              to={resource.href}
                              className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                            >
                              <div className="text-sm font-medium leading-none">{resource.title}</div>
                              <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                {resource.description}
                              </p>
                            </Link>
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuLink
                    asChild
                    className={cn(
                      "font-medium transition-colors hover:text-primary",
                      isActive("/media") ? "text-primary" : "text-foreground"
                    )}
                  >
                    <Link to="/media">Media & Events</Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuLink
                    asChild
                    className={cn(
                      "font-medium transition-colors hover:text-primary",
                      isActive("/blog") ? "text-primary" : "text-foreground"
                    )}
                  >
                    <Link to="/blog">Blog</Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuLink
                    asChild
                    className={cn(
                      "font-medium transition-colors hover:text-primary",
                      isActive("/contact") ? "text-primary" : "text-foreground"
                    )}
                  >
                    <Link to="/contact">Contact</Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>

            <Button asChild variant="secondary" className="shadow-yellow mr-3">
              <a href="https://os.dsenergize.com" target="_blank" rel="noopener noreferrer">
                Our OS
              </a>
            </Button>
            <Button asChild variant="default" className="shadow-orange">
              <Link to="/pricing">Pricing & Plans</Link>
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden py-4 space-y-2 border-t border-border/40">
            <Link
              to="/"
              className={cn(
                "block px-3 py-2 text-sm font-medium transition-colors hover:text-primary",
                isActive("/") ? "text-primary bg-primary/5" : "text-foreground"
              )}
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/about"
              className={cn(
                "block px-3 py-2 text-sm font-medium transition-colors hover:text-primary",
                isActive("/about") ? "text-primary bg-primary/5" : "text-foreground"
              )}
              onClick={() => setIsOpen(false)}
            >
              About Us
            </Link>
            <div className="px-3 py-2">
              <div className="text-sm font-medium text-foreground mb-2">Solutions</div>
              <div className="pl-4 space-y-1">
                {solutions.map((solution) => (
                  <Link
                    key={solution.title}
                    to={solution.href}
                    className="block py-1 text-sm text-muted-foreground hover:text-primary"
                    onClick={() => setIsOpen(false)}
                  >
                    {solution.title}
                  </Link>
                ))}
              </div>
            </div>
            <div className="px-3 py-2">
              <div className="text-sm font-medium text-foreground mb-2">Resources</div>
              <div className="pl-4 space-y-1">
                {resources.map((resource) => (
                  <Link
                    key={resource.title}
                    to={resource.href}
                    className="block py-1 text-sm text-muted-foreground hover:text-primary"
                    onClick={() => setIsOpen(false)}
                  >
                    {resource.title}
                  </Link>
                ))}
              </div>
            </div>
            <Link
              to="/media"
              className={cn(
                "block px-3 py-2 text-sm font-medium transition-colors hover:text-primary",
                isActive("/media") ? "text-primary bg-primary/5" : "text-foreground"
              )}
              onClick={() => setIsOpen(false)}
            >
              Media & Events
            </Link>
            <Link
              to="/blog"
              className={cn(
                "block px-3 py-2 text-sm font-medium transition-colors hover:text-primary",
                isActive("/blog") ? "text-primary bg-primary/5" : "text-foreground"
              )}
              onClick={() => setIsOpen(false)}
            >
              Blog
            </Link>
            <Link
              to="/contact"
              className={cn(
                "block px-3 py-2 text-sm font-medium transition-colors hover:text-primary",
                isActive("/contact") ? "text-primary bg-primary/5" : "text-foreground"
              )}
              onClick={() => setIsOpen(false)}
            >
              Contact
            </Link>
            <div className="px-3 pt-2 space-y-2">
              <Button asChild variant="secondary" className="w-full">
                <a href="https://os.dsenergize.com" target="_blank" rel="noopener noreferrer">
                  Our OS
                </a>
              </Button>
              <Button asChild variant="default" className="w-full">
                <Link to="/pricing" onClick={() => setIsOpen(false)}>
                  Pricing & Plans
                </Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;