import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Plane, Clock, Bed, Utensils, Wifi, Monitor, Crown, Shield } from "lucide-react";
import BookingForm from "@/components/booking-form";
import { formatIndianCurrency } from "@/lib/currency";
import type { FlightWithRelations } from "@shared/schema";

export default function BookingBusiness() {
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
            classType="business"
            onSuccess={handleBookingSuccess}
          />
        </div>
      </div>
    );
  }

  const features = [
    { icon: Bed, text: "Lie-flat seats with 180-degree recline and 60-inch pitch" },
    { icon: Utensils, text: "Premium multi-course dining with chef-curated meals" },
    { icon: Monitor, text: "Large personal entertainment screen with premium content" },
    { icon: Wifi, text: "Complimentary high-speed Wi-Fi throughout the flight" },
    { icon: Crown, text: "Priority check-in, boarding, and baggage handling" },
    { icon: Shield, text: "Access to exclusive business lounges at airports" },
  ];

  const businessPrice = Number(selectedFlight.businessPrice) || Number(selectedFlight.economyPrice) * 3;

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section 
        className="relative bg-gradient-to-r from-primary/90 to-accent/90 py-16"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1473625247510-8ceb1760943f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=600')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundBlendMode: "overlay"
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Crown className="h-8 w-8" />
              <h1 className="text-4xl md:text-5xl font-bold" data-testid="text-business-title">
                Business Class
              </h1>
            </div>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto" data-testid="text-business-subtitle">
              Experience luxury and comfort with premium amenities and personalized service
            </p>
            <div className="flex items-center justify-center gap-3">
              <Badge className="bg-white/20 text-white text-lg px-4 py-2" data-testid="badge-starting-price">
                Starting from {formatIndianCurrency(24999)}
              </Badge>
              <Badge className="bg-primary text-primary-foreground text-sm px-3 py-1" data-testid="badge-popular">
                MOST POPULAR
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
            <Card className="ring-2 ring-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2" data-testid="text-selected-flight">
                  <Plane className="h-5 w-5 text-primary" />
                  Selected Flight - Business Class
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
                      <div className="h-0.5 bg-muted flex-1"></div>
                      <div className="flex items-center bg-primary/10 px-3 py-1 rounded-full mx-3">
                        <Clock className="text-primary h-4 w-4 mr-1" />
                        <span className="text-sm text-primary font-medium" data-testid="text-flight-duration">
                          2h 45m
                        </span>
                      </div>
                      <div className="h-0.5 bg-muted flex-1"></div>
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
                      <p className="text-sm text-muted-foreground">Business Class</p>
                      <p className="text-2xl font-bold text-primary" data-testid="text-business-price">
                        {formatIndianCurrency(businessPrice)}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Business Class Features */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2" data-testid="text-features-title">
                  <Crown className="h-5 w-5 text-primary" />
                  Premium Business Class Features
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 gap-6">
                  {features.map((feature, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
                      <div className="bg-primary/10 p-2 rounded-lg flex-shrink-0">
                        <feature.icon className="h-5 w-5 text-primary" />
                      </div>
                      <p className="text-muted-foreground" data-testid={`text-feature-${index}`}>
                        {feature.text}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 p-4 bg-primary/5 rounded-lg border border-primary/20">
                  <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2" data-testid="text-privileges-title">
                    <Shield className="h-4 w-4 text-primary" />
                    Exclusive Privileges
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Cabin Baggage</p>
                      <p className="font-medium" data-testid="text-cabin-baggage">2 x 8kg (premium handling)</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Check-in Baggage</p>
                      <p className="font-medium" data-testid="text-checkin-baggage">30kg included</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Lounge Access</p>
                      <p className="font-medium" data-testid="text-lounge-access">Complimentary business lounge</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Priority Services</p>
                      <p className="font-medium" data-testid="text-priority-services">Check-in, boarding & baggage</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Booking Summary Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-8 ring-2 ring-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2" data-testid="text-booking-summary">
                  <Crown className="h-5 w-5 text-primary" />
                  Business Class Booking
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Base Fare</span>
                    <span className="font-medium" data-testid="text-base-fare">
                      {formatIndianCurrency(businessPrice)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Taxes & Fees</span>
                    <span className="font-medium" data-testid="text-taxes">Included</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Service Class</span>
                    <span className="font-medium text-primary" data-testid="text-service-class">Business</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Lounge Access</span>
                    <span className="font-medium text-green-600" data-testid="text-lounge-included">Included</span>
                  </div>
                  
                  <div className="border-t border-border pt-4">
                    <div className="flex justify-between text-lg font-bold">
                      <span className="text-foreground">Total Amount</span>
                      <span className="text-primary" data-testid="text-total-amount">
                        {formatIndianCurrency(businessPrice)}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      *All inclusive price per person
                    </p>
                  </div>

                  <Button 
                    className="w-full mt-6" 
                    size="lg"
                    onClick={() => setShowBookingForm(true)}
                    data-testid="button-proceed-booking"
                  >
                    <Crown className="mr-2 h-4 w-4" />
                    Proceed to Book Business
                  </Button>

                  <div className="text-center text-sm text-muted-foreground space-y-1">
                    <p>✓ Free cancellation within 24 hours</p>
                    <p>✓ Flexible date changes</p>
                    <p>✓ Priority customer support</p>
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
