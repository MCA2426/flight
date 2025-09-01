import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Plane, Clock, Crown, Utensils, Wifi, Monitor, Shield, Star, Sparkles } from "lucide-react";
import BookingForm from "@/components/booking-form";
import { formatIndianCurrency } from "@/lib/currency";
import type { FlightWithRelations } from "@shared/schema";

export default function BookingFirst() {
  const [, setLocation] = useLocation();
  const [selectedFlight, setSelectedFlight] = useState<FlightWithRelations | null>(null);
  const [showBookingForm, setShowBookingForm] = useState(false);

  // Get flight ID from URL params
  const urlParams = new URLSearchParams(window.location.search);
  const flightId = urlParams.get('flight');

  const { data: flight, isLoading, error } = useQuery({
    queryKey: ["/api/flights", flightId],
    enabled: !!flightId,
  });

  useEffect(() => {
    if (flight) {
      setSelectedFlight(flight);
    }
  }, [flight]);

  const handleBookingSuccess = (bookingId: string) => {
    setLocation(`/booking-confirmation?booking=${bookingId}`);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading flight details...</p>
        </div>
      </div>
    );
  }

  if (error || !selectedFlight) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="p-6 text-center">
            <p className="text-destructive mb-4">Flight not found or error loading flight details</p>
            <Button onClick={() => setLocation("/")} data-testid="button-back-to-home">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (showBookingForm) {
    return (
      <div className="min-h-screen bg-background py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <Button 
              variant="ghost" 
              onClick={() => setShowBookingForm(false)}
              data-testid="button-back-to-details"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Flight Details
            </Button>
          </div>
          <BookingForm 
            flight={selectedFlight}
            classType="first"
            onSuccess={handleBookingSuccess}
          />
        </div>
      </div>
    );
  }

  const features = [
    { icon: Crown, text: "Private luxury suites with fully enclosed cabins and sliding doors" },
    { icon: Utensils, text: "Michelin-star level gourmet dining with personal chef consultation" },
    { icon: Monitor, text: "32-inch 4K entertainment screen with noise-canceling headphones" },
    { icon: Wifi, text: "Ultra-high-speed complimentary Wi-Fi with unlimited data" },
    { icon: Star, text: "Dedicated personal flight attendant for each passenger" },
    { icon: Sparkles, text: "On-demand spa services and premium amenity kits" },
  ];

  const firstClassPrice = Number(selectedFlight.firstClassPrice) || Number(selectedFlight.economyPrice) * 5;

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section 
        className="relative bg-gradient-to-r from-primary/90 to-accent/90 py-16"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1556075798-4825dfaaf498?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=600')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundBlendMode: "overlay"
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Star className="h-10 w-10 text-yellow-400" />
              <h1 className="text-4xl md:text-5xl font-bold" data-testid="text-first-title">
                First Class
              </h1>
              <Star className="h-10 w-10 text-yellow-400" />
            </div>
            <p className="text-xl md:text-2xl mb-8 max-w-4xl mx-auto" data-testid="text-first-subtitle">
              The pinnacle of luxury air travel with unparalleled comfort, privacy, and personalized service
            </p>
            <div className="flex items-center justify-center gap-3">
              <Badge className="bg-yellow-400/20 text-yellow-300 border border-yellow-400/30 text-lg px-4 py-2" data-testid="badge-starting-price">
                Starting from {formatIndianCurrency(45999)}
              </Badge>
              <Badge className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black text-sm px-3 py-1 font-semibold" data-testid="badge-ultra-luxury">
                ULTRA LUXURY
              </Badge>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-6">
          <Button 
            variant="ghost" 
            onClick={() => setLocation("/")}
            data-testid="button-back-home"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Search
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Flight Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Selected Flight Card */}
            <Card className="ring-2 ring-yellow-400/30 bg-gradient-to-br from-card to-yellow-50/30">
              <CardHeader>
                <CardTitle className="flex items-center gap-2" data-testid="text-selected-flight">
                  <Plane className="h-5 w-5 text-primary" />
                  <Star className="h-4 w-4 text-yellow-500" />
                  Selected Flight - First Class
                  <Star className="h-4 w-4 text-yellow-500" />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center md:text-left">
                    <div className="text-2xl font-bold text-foreground" data-testid="text-departure-time">
                      {selectedFlight.departureTime.slice(0, 5)}
                    </div>
                    <div className="text-muted-foreground" data-testid="text-origin-city">
                      {selectedFlight.origin.city}
                    </div>
                    <div className="text-sm text-muted-foreground" data-testid="text-origin-code">
                      ({selectedFlight.origin.code})
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-2">
                      <div className="h-0.5 bg-gradient-to-r from-yellow-400 to-primary flex-1"></div>
                      <div className="flex items-center bg-gradient-to-r from-yellow-400/10 to-primary/10 px-3 py-1 rounded-full mx-3 border border-yellow-400/20">
                        <Clock className="text-primary h-4 w-4 mr-1" />
                        <span className="text-sm text-primary font-medium" data-testid="text-flight-duration">
                          2h 45m
                        </span>
                      </div>
                      <div className="h-0.5 bg-gradient-to-l from-yellow-400 to-primary flex-1"></div>
                    </div>
                    <div className="text-sm text-muted-foreground" data-testid="text-flight-number">
                      {selectedFlight.flightNumber}
                    </div>
                    <div className="text-xs text-muted-foreground" data-testid="text-aircraft-type">
                      {selectedFlight.aircraft.type} {selectedFlight.aircraft.model}
                    </div>
                  </div>
                  
                  <div className="text-center md:text-right">
                    <div className="text-2xl font-bold text-foreground" data-testid="text-arrival-time">
                      {selectedFlight.arrivalTime.slice(0, 5)}
                    </div>
                    <div className="text-muted-foreground" data-testid="text-destination-city">
                      {selectedFlight.destination.city}
                    </div>
                    <div className="text-sm text-muted-foreground" data-testid="text-destination-code">
                      ({selectedFlight.destination.code})
                    </div>
                  </div>
                </div>
                
                <div className="mt-6 pt-6 border-t border-border">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Flight Date</p>
                      <p className="font-medium" data-testid="text-flight-date">
                        {new Date(selectedFlight.departureDate).toLocaleDateString('en-IN', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">First Class</p>
                      <p className="text-2xl font-bold bg-gradient-to-r from-yellow-600 to-primary bg-clip-text text-transparent" data-testid="text-first-price">
                        {formatIndianCurrency(firstClassPrice)}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* First Class Features */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2" data-testid="text-features-title">
                  <Star className="h-5 w-5 text-yellow-500" />
                  Ultra-Luxury First Class Features
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 gap-6">
                  {features.map((feature, index) => (
                    <div key={index} className="flex items-start gap-3 p-4 bg-gradient-to-r from-yellow-50/50 to-primary/5 rounded-lg border border-yellow-200/30">
                      <div className="bg-gradient-to-br from-yellow-400/20 to-primary/20 p-3 rounded-lg flex-shrink-0">
                        <feature.icon className="h-6 w-6 text-primary" />
                      </div>
                      <p className="text-muted-foreground text-sm leading-relaxed" data-testid={`text-feature-${index}`}>
                        {feature.text}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 p-6 bg-gradient-to-br from-yellow-50/50 to-primary/5 rounded-lg border border-yellow-400/20">
                  <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2" data-testid="text-privileges-title">
                    <Crown className="h-5 w-5 text-yellow-600" />
                    Exclusive First Class Privileges
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                    <div className="space-y-2">
                      <div>
                        <p className="text-muted-foreground">Cabin Baggage</p>
                        <p className="font-medium" data-testid="text-cabin-baggage">2 x 10kg (white-glove handling)</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Check-in Baggage</p>
                        <p className="font-medium" data-testid="text-checkin-baggage">40kg included</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div>
                        <p className="text-muted-foreground">Exclusive Lounges</p>
                        <p className="font-medium" data-testid="text-lounge-access">First Class private lounges</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Concierge Service</p>
                        <p className="font-medium" data-testid="text-concierge-service">24/7 personal assistance</p>
                      </div>
                    </div>
                    <div className="md:col-span-2 pt-4 border-t border-yellow-200/30">
                      <div>
                        <p className="text-muted-foreground">Ground Transportation</p>
                        <p className="font-medium" data-testid="text-ground-transport">Complimentary luxury car service to/from airport</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Booking Summary Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-8 ring-2 ring-yellow-400/30 bg-gradient-to-br from-card to-yellow-50/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2" data-testid="text-booking-summary">
                  <Star className="h-5 w-5 text-yellow-500" />
                  First Class Booking
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Base Fare</span>
                    <span className="font-medium" data-testid="text-base-fare">
                      {formatIndianCurrency(firstClassPrice)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Taxes & Fees</span>
                    <span className="font-medium" data-testid="text-taxes">Included</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Service Class</span>
                    <span className="font-medium bg-gradient-to-r from-yellow-600 to-primary bg-clip-text text-transparent" data-testid="text-service-class">
                      First Class
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Concierge Service</span>
                    <span className="font-medium text-green-600" data-testid="text-concierge-included">Included</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Ground Transport</span>
                    <span className="font-medium text-green-600" data-testid="text-transport-included">Included</span>
                  </div>
                  
                  <div className="border-t border-yellow-200/30 pt-4">
                    <div className="flex justify-between text-lg font-bold">
                      <span className="text-foreground">Total Amount</span>
                      <span className="bg-gradient-to-r from-yellow-600 to-primary bg-clip-text text-transparent" data-testid="text-total-amount">
                        {formatIndianCurrency(firstClassPrice)}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      *All inclusive luxury package per person
                    </p>
                  </div>

                  <Button 
                    className="w-full mt-6 bg-gradient-to-r from-yellow-500 to-primary hover:from-yellow-600 hover:to-primary/90 text-white" 
                    size="lg"
                    onClick={() => setShowBookingForm(true)}
                    data-testid="button-proceed-booking"
                  >
                    <Star className="mr-2 h-4 w-4" />
                    Proceed to Book First Class
                  </Button>

                  <div className="text-center text-sm text-muted-foreground space-y-1">
                    <p>✓ Free cancellation within 48 hours</p>
                    <p>✓ Flexible date/time changes</p>
                    <p>✓ Dedicated first class support line</p>
                    <p>✓ Personal travel concierge</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
