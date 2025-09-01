import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Loader2 } from "lucide-react";
import { insertPassengerSchema, insertBookingSchema, type InsertPassenger, type FlightWithRelations } from "@shared/schema";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { formatIndianCurrency } from "@/lib/currency";
import { z } from "zod";

const passengerFormSchema = insertPassengerSchema.extend({
  confirmEmail: z.string().email("Invalid email address"),
}).refine((data) => data.email === data.confirmEmail, {
  message: "Email addresses must match",
  path: ["confirmEmail"],
});

interface BookingFormProps {
  flight: FlightWithRelations;
  classType: "economy" | "business" | "first";
  onSuccess: (bookingId: string) => void;
}

export default function BookingForm({ flight, classType, onSuccess }: BookingFormProps) {
  const { toast } = useToast();

  const getPrice = () => {
    switch (classType) {
      case "business":
        return Number(flight.businessPrice) || 0;
      case "first":
        return Number(flight.firstClassPrice) || 0;
      default:
        return Number(flight.economyPrice) || 0;
    }
  };

  const form = useForm<InsertPassenger & { confirmEmail: string }>({
    resolver: zodResolver(passengerFormSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      confirmEmail: "",
      phone: "",
      dateOfBirth: "",
    },
  });

  const bookingMutation = useMutation({
    mutationFn: async (passengerData: InsertPassenger) => {
      // First create the passenger
      const passengerResponse = await apiRequest("POST", "/api/passengers", passengerData);
      const passenger = await passengerResponse.json();

      // Then create the booking
      const bookingData = {
        flightId: flight.id,
        passengerId: passenger.id,
        classType,
        price: getPrice().toString(),
        status: "confirmed",
      };

      const bookingResponse = await apiRequest("POST", "/api/bookings", bookingData);
      return bookingResponse.json();
    },
    onSuccess: (booking) => {
      toast({
        title: "Booking confirmed!",
        description: `Your booking reference is ${booking.bookingReference}`,
      });
      queryClient.invalidateQueries({ queryKey: ["/api/bookings"] });
      queryClient.invalidateQueries({ queryKey: ["/api/passengers"] });
      onSuccess(booking.id);
    },
    onError: (error) => {
      toast({
        title: "Booking failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertPassenger & { confirmEmail: string }) => {
    const { confirmEmail, ...passengerData } = data;
    bookingMutation.mutate(passengerData);
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle data-testid="text-passenger-details-title">Passenger Details</CardTitle>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="firstName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>First Name *</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Enter first name" 
                              {...field}
                              data-testid="input-first-name"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="lastName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Last Name *</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Enter last name" 
                              {...field}
                              data-testid="input-last-name"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email *</FormLabel>
                          <FormControl>
                            <Input 
                              type="email"
                              placeholder="your@email.com" 
                              {...field}
                              data-testid="input-email"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="confirmEmail"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Confirm Email *</FormLabel>
                          <FormControl>
                            <Input 
                              type="email"
                              placeholder="Confirm your email" 
                              {...field}
                              data-testid="input-confirm-email"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone *</FormLabel>
                          <FormControl>
                            <Input 
                              type="tel"
                              placeholder="+91 9876543210" 
                              {...field}
                              data-testid="input-phone"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="dateOfBirth"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Date of Birth *</FormLabel>
                          <FormControl>
                            <Input 
                              type="date" 
                              {...field}
                              max={new Date(Date.now() - 18 * 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]}
                              data-testid="input-date-of-birth"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button 
                      type="button" 
                      variant="secondary" 
                      className="flex-1"
                      data-testid="button-cancel-booking"
                    >
                      Cancel
                    </Button>
                    <Button 
                      type="submit" 
                      className="flex-1"
                      disabled={bookingMutation.isPending}
                      data-testid="button-confirm-booking"
                    >
                      {bookingMutation.isPending ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      ) : null}
                      Confirm Booking
                    </Button>
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle data-testid="text-booking-summary-title">Booking Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Flight:</span>
                  <span className="font-medium text-foreground" data-testid="text-summary-flight-number">
                    {flight.flightNumber}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Route:</span>
                  <span className="font-medium text-foreground" data-testid="text-summary-route">
                    {flight.origin.city} → {flight.destination.city}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Date:</span>
                  <span className="font-medium text-foreground" data-testid="text-summary-date">
                    {new Date(flight.departureDate).toLocaleDateString('en-IN')}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Class:</span>
                  <span className="font-medium text-foreground" data-testid="text-summary-class">
                    {classType.charAt(0).toUpperCase() + classType.slice(1)}
                  </span>
                </div>
                <div className="border-t border-border pt-3 mt-4">
                  <div className="flex justify-between text-lg font-bold">
                    <span className="text-foreground">Total:</span>
                    <span className="text-primary" data-testid="text-summary-total">
                      {formatIndianCurrency(getPrice())}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
