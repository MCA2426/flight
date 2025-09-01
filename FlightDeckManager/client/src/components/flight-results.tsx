import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plane, Eye } from "lucide-react";
import { Link } from "wouter";
import { formatIndianCurrency } from "@/lib/currency";
import type { FlightWithRelations } from "@shared/schema";

interface FlightResultsProps {
  flights: FlightWithRelations[];
  isVisible: boolean;
}

export default function FlightResults({ flights, isVisible }: FlightResultsProps) {
  if (!isVisible || flights.length === 0) {
    return null;
  }

  const formatTime = (time: string) => {
    return new Date(`1970-01-01T${time}`).toLocaleTimeString('en-IN', { 
      hour: '2-digit', 
      minute: '2-digit', 
      hour12: false 
    });
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  const calculateDuration = (depTime: string, arrTime: string) => {
    const dep = new Date(`1970-01-01T${depTime}`);
    const arr = new Date(`1970-01-01T${arrTime}`);
    const diffMs = arr.getTime() - dep.getTime();
    const hours = Math.floor(diffMs / (1000 * 60 * 60));
    const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
    return `${hours}h ${minutes}m`;
  };

  return (
    <div className="mt-12 slide-up" data-testid="section-flight-results">
      <h3 className="text-2xl font-bold text-foreground mb-6" data-testid="text-results-title">
        Available Flights
      </h3>
      
      <div className="space-y-4">
        {flights.map((flight) => (
          <Card key={flight.id} className="shadow-lg hover:shadow-xl transition-shadow">
            <CardContent className="p-6">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-6 mb-4 lg:mb-0">
                  <div className="text-center md:text-left">
                    <div className="text-2xl font-bold text-foreground" data-testid={`text-departure-time-${flight.id}`}>
                      {formatTime(flight.departureTime)}
                    </div>
                    <div className="text-muted-foreground" data-testid={`text-origin-${flight.id}`}>
                      {flight.origin.city} ({flight.origin.code})
                    </div>
                    <div className="text-sm text-muted-foreground" data-testid={`text-departure-date-${flight.id}`}>
                      {formatDate(flight.departureDate)}
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-2">
                      <div className="h-0.5 bg-muted flex-1"></div>
                      <Plane className="text-primary mx-3 h-5 w-5" />
                      <div className="h-0.5 bg-muted flex-1"></div>
                    </div>
                    <div className="text-sm text-muted-foreground" data-testid={`text-duration-${flight.id}`}>
                      {calculateDuration(flight.departureTime, flight.arrivalTime)}
                    </div>
                    <div className="text-xs text-muted-foreground" data-testid={`text-flight-number-${flight.id}`}>
                      {flight.flightNumber}
                    </div>
                  </div>
                  
                  <div className="text-center md:text-right">
                    <div className="text-2xl font-bold text-foreground" data-testid={`text-arrival-time-${flight.id}`}>
                      {formatTime(flight.arrivalTime)}
                    </div>
                    <div className="text-muted-foreground" data-testid={`text-destination-${flight.id}`}>
                      {flight.destination.city} ({flight.destination.code})
                    </div>
                    <div className="text-sm text-muted-foreground" data-testid={`text-arrival-date-${flight.id}`}>
                      {formatDate(flight.arrivalDate)}
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row lg:flex-col gap-4 lg:ml-8">
                  <div className="text-center lg:text-right">
                    <div className="text-3xl font-bold text-foreground" data-testid={`text-price-${flight.id}`}>
                      {formatIndianCurrency(Number(flight.economyPrice))}
                    </div>
                    <div className="text-sm text-muted-foreground">per person</div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <Link href={`/booking/economy?flight=${flight.id}`}>
                      <Button className="w-full" data-testid={`button-select-flight-${flight.id}`}>
                        Select Flight
                      </Button>
                    </Link>
                    <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80" data-testid={`button-view-details-${flight.id}`}>
                      <Eye className="mr-1 h-4 w-4" />
                      View Details
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
