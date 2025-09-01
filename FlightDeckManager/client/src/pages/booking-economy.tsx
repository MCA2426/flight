import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Plane, Clock, Users, Wifi, Monitor, Coffee } from "lucide-react";
import BookingForm from "@/components/booking-form";
import { formatIndianCurrency } from "@/lib/currency";
import type { FlightWithRelations } from "@shared/schema";

export default function BookingEconomy() {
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
            classType="economy"
            onSuccess={handleBookingSuccess}
          />
        </div>
      </div>
    );
  }

  const features = [
    { icon: Users, text: "Standard comfortable seating with 31-32 inch pitch" },
    { icon: Coffee, text: "Complimentary meals and refreshments" },
    { icon: Monitor, text: "Personal in-flight entertainment system" },
    { icon: Wifi, text: "Wi-Fi connectivity available (charges apply)" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section 
        className="relative bg-gradient-to-r from-primary/90 to-accent/90 py-16"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=600')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundBlendMode: "overlay"
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-4" data-testid="text-economy-title">
              Economy Class Experience
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto" data-testid="text-economy-subtitle">
              Comfortable travel at great value with all essential amenities included
            </p>
            <Badge className="bg-white/20 text-white text-lg px-4 py-2" data-testid="badge-starting-price">
              Starting from {formatIndianCurrency(4999)}
            </Badge>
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
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2" data-testid="text-selected-flight">
                  <Plane className="h-5 w-5 text-primary" />
                  Selected Flight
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
                      <p className="text-sm text-muted-foreground">Economy Class</p>
                      <p className="text-2xl font-bold text-primary" data-testid="text-economy-price">
                        {formatIndianCurrency(Number(selectedFlight.economyPrice))}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Economy Class Features */}
            <Card>
              <CardHeader>
                <CardTitle data-testid="text-features-title">Economy Class Features</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {features.map((feature, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="bg-primary/10 p-2 rounded-lg flex-shrink-0">
                        <feature.icon className="h-5 w-5 text-primary" />
                      </div>
                      <p className="text-muted-foreground" data-testid={`text-feature-${index}`}>
                        {feature.text}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 p-4 bg-muted/30 rounded-lg">
                  <h4 className="font-semibold text-foreground mb-2" data-testid="text-baggage-title">
                    Baggage Allowance
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Cabin Baggage</p>
                      <p className="font-medium" data-testid="text-cabin-baggage">7kg (55cm x 35cm x 25cm)</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Check-in Baggage</p>
                      <p className="font-medium" data-testid="text-checkin-baggage">20kg included</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Booking Summary Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-8">
              <CardHeader>
                <CardTitle data-testid="text-booking-summary">Booking Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Base Fare</span>
                    <span className="font-medium" data-testid="text-base-fare">
                      {formatIndianCurrency(Number(selectedFlight.economyPrice))}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Taxes & Fees</span>
                    <span className="font-medium" data-testid="text-taxes">Included</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Service Class</span>
                    <span className="font-medium" data-testid="text-service-class">Economy</span>
                  </div>
                  
                  <div className="border-t border-border pt-4">
                    <div className="flex justify-between text-lg font-bold">
                      <span className="text-foreground">Total Amount</span>
                      <span className="text-primary" data-testid="text-total-amount">
                        {formatIndianCurrency(Number(selectedFlight.economyPrice))}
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
                    Proceed to Book
                  </Button>

                  <div className="text-center text-sm text-muted-foreground">
                    <p>Free cancellation within 24 hours</p>
                    <p>No hidden charges</p>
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
