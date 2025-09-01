import { useState } from "react";
import HeroSection from "@/components/hero-section";
import FlightSearch from "@/components/flight-search";
import FlightResults from "@/components/flight-results";
import ServiceClasses from "@/components/service-classes";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Shield, Clock, IndianRupee, Headphones, Facebook, Twitter, Instagram, Linkedin, Phone, Mail, MapPin } from "lucide-react";
import type { FlightWithRelations } from "@shared/schema";

export default function Home() {
  const [searchResults, setSearchResults] = useState<FlightWithRelations[]>([]);
  const [showResults, setShowResults] = useState(false);

  const handleSearchResults = (results: FlightWithRelations[]) => {
    setSearchResults(results);
    setShowResults(true);
    // Scroll to results
    setTimeout(() => {
      document.getElementById('search-results')?.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }, 100);
  };

  const scrollToBooking = () => {
    document.getElementById('flight-search')?.scrollIntoView({ 
      behavior: 'smooth'
    });
  };

  const features = [
    {
      icon: Shield,
      title: "Safety First",
      description: "100% safety compliance with international aviation standards",
      color: "text-primary bg-primary/10"
    },
    {
      icon: Clock,
      title: "On-Time Performance", 
      description: "95% on-time departure record across all routes",
      color: "text-accent bg-accent/10"
    },
    {
      icon: IndianRupee,
      title: "Best Prices",
      description: "Competitive pricing with no hidden charges",
      color: "text-green-600 bg-green-100"
    },
    {
      icon: Headphones,
      title: "24/7 Support",
      description: "Round-the-clock customer service in multiple languages",
      color: "text-blue-600 bg-blue-100"
    }
  ];

  const destinations = [
    {
      name: "Goa",
      description: "Beautiful beaches and vibrant nightlife",
      price: 4999,
      image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=300",
      code: "GOI"
    },
    {
      name: "Kashmir",
      description: "Paradise on earth with stunning landscapes", 
      price: 7999,
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=300",
      code: "SXR"
    },
    {
      name: "Kerala",
      description: "God's own country with serene backwaters",
      price: 6799,
      image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=300",
      code: "COK"
    }
  ];

  return (
    <div className="min-h-screen">
      <HeroSection onBookFlight={scrollToBooking} />
      
      <div id="flight-search">
        <FlightSearch onSearchResults={handleSearchResults} />
      </div>

      <div id="search-results">
        <FlightResults flights={searchResults} isVisible={showResults} />
      </div>

      <ServiceClasses />

      {/* Features Section */}
      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="text-features-title">
              Why Choose SkyLine Airways
            </h2>
            <p className="text-muted-foreground text-lg" data-testid="text-features-subtitle">
              Experience the difference with our premium services
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${feature.color}`}>
                  <feature.icon className="h-8 w-8" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2" data-testid={`text-feature-title-${index}`}>
                  {feature.title}
                </h3>
                <p className="text-muted-foreground" data-testid={`text-feature-description-${index}`}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="text-destinations-title">
              Popular Destinations
            </h2>
            <p className="text-muted-foreground text-lg" data-testid="text-destinations-subtitle">
              Discover amazing places across India
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {destinations.map((destination, index) => (
              <Card key={index} className="shadow-lg hover:shadow-xl transition-shadow group cursor-pointer overflow-hidden">
                <img 
                  src={destination.image} 
                  alt={`${destination.name} destination`}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  data-testid={`img-destination-${destination.code}`}
                />
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-2" data-testid={`text-destination-name-${destination.code}`}>
                    {destination.name}
                  </h3>
                  <p className="text-muted-foreground mb-4" data-testid={`text-destination-description-${destination.code}`}>
                    {destination.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-semibold text-primary" data-testid={`text-destination-price-${destination.code}`}>
                      Starting ₹{destination.price.toLocaleString('en-IN')}
                    </span>
                    <Button variant="ghost" className="text-primary hover:text-primary/80" data-testid={`button-book-destination-${destination.code}`}>
                      Book Now →
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <i className="fas fa-plane text-primary text-2xl mr-3"></i>
                <h3 className="text-lg font-bold text-foreground" data-testid="text-footer-logo">SkyLine Airways</h3>
              </div>
              <p className="text-muted-foreground mb-4" data-testid="text-footer-description">
                India's leading airline connecting dreams with destinations across the country.
              </p>
              <div className="flex space-x-4">
                <Button variant="ghost" size="sm" data-testid="link-facebook">
                  <Facebook className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="sm" data-testid="link-twitter">
                  <Twitter className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="sm" data-testid="link-instagram">
                  <Instagram className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="sm" data-testid="link-linkedin">
                  <Linkedin className="h-5 w-5" />
                </Button>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4" data-testid="text-footer-quick-links">Quick Links</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-book-flights">Book Flights</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-manage-booking">Manage Booking</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-flight-status">Flight Status</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-check-in">Check-in Online</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4" data-testid="text-footer-support">Support</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-customer-care">Customer Care</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-baggage-policy">Baggage Policy</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-cancellation">Cancellation</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-travel-guidelines">Travel Guidelines</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4" data-testid="text-footer-contact">Contact</h4>
              <ul className="space-y-2">
                <li className="flex items-center text-muted-foreground">
                  <Phone className="mr-2 h-4 w-4" />
                  <span data-testid="text-contact-phone">+91 1800-123-4567</span>
                </li>
                <li className="flex items-center text-muted-foreground">
                  <Mail className="mr-2 h-4 w-4" />
                  <span data-testid="text-contact-email">support@skylineairways.com</span>
                </li>
                <li className="flex items-center text-muted-foreground">
                  <MapPin className="mr-2 h-4 w-4" />
                  <span data-testid="text-contact-location">New Delhi, India</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border mt-8 pt-8 text-center">
            <p className="text-muted-foreground" data-testid="text-footer-copyright">
              &copy; 2024 SkyLine Airways. All rights reserved. | Privacy Policy | Terms of Service
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
