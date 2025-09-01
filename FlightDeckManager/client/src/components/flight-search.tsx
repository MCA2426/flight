import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2, Plane, PlaneLanding, PlaneTakeoff, Users, Calendar, Search } from "lucide-react";
import { flightSearchSchema, type FlightSearch } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { AIRPORTS } from "@/lib/airports";

interface FlightSearchProps {
  onSearchResults: (results: any[]) => void;
}

export default function FlightSearch({ onSearchResults }: FlightSearchProps) {
  const { toast } = useToast();
  
  const form = useForm<FlightSearch>({
    resolver: zodResolver(flightSearchSchema),
    defaultValues: {
      origin: "",
      destination: "",
      departureDate: "",
      returnDate: "",
      passengers: 1,
    },
  });

  const searchMutation = useMutation({
    mutationFn: async (data: FlightSearch) => {
      const response = await apiRequest("POST", "/api/flights/search", data);
      return response.json();
    },
    onSuccess: (results) => {
      onSearchResults(results);
      toast({
        title: "Flights found",
        description: `Found ${results.length} available flights`,
      });
    },
    onError: (error) => {
      toast({
        title: "Search failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: FlightSearch) => {
    searchMutation.mutate(data);
  };

  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="text-search-title">
            Search & Book Flights
          </h2>
          <p className="text-muted-foreground text-lg" data-testid="text-search-subtitle">
            Find the best flights across India at competitive prices
          </p>
        </div>

        <Card className="shadow-xl">
          <CardContent className="p-8">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                  <FormField
                    control={form.control}
                    name="origin"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-2" data-testid="label-origin">
                          <PlaneTakeoff className="text-primary h-4 w-4" />
                          From
                        </FormLabel>
                        <FormControl>
                          <Select value={field.value} onValueChange={field.onChange}>
                            <SelectTrigger data-testid="select-origin">
                              <SelectValue placeholder="Select Origin" />
                            </SelectTrigger>
                            <SelectContent>
                              {AIRPORTS.origins.map((airport) => (
                                <SelectItem key={airport.code} value={airport.code}>
                                  {airport.name} ({airport.code})
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="destination"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-2" data-testid="label-destination">
                          <PlaneLanding className="text-accent h-4 w-4" />
                          To
                        </FormLabel>
                        <FormControl>
                          <Select value={field.value} onValueChange={field.onChange}>
                            <SelectTrigger data-testid="select-destination">
                              <SelectValue placeholder="Select Destination" />
                            </SelectTrigger>
                            <SelectContent>
                              {AIRPORTS.destinations.map((airport) => (
                                <SelectItem key={airport.code} value={airport.code}>
                                  {airport.name} ({airport.code})
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="departureDate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-2" data-testid="label-departure">
                          <Calendar className="text-primary h-4 w-4" />
                          Departure
                        </FormLabel>
                        <FormControl>
                          <Input 
                            type="date" 
                            {...field} 
                            min={new Date().toISOString().split('T')[0]}
                            data-testid="input-departure-date"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="returnDate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-2" data-testid="label-return">
                          <Calendar className="text-accent h-4 w-4" />
                          Return (Optional)
                        </FormLabel>
                        <FormControl>
                          <Input 
                            type="date" 
                            {...field} 
                            min={form.watch("departureDate") || new Date().toISOString().split('T')[0]}
                            data-testid="input-return-date"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="passengers"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-2" data-testid="label-passengers">
                          <Users className="text-primary h-4 w-4" />
                          Passengers
                        </FormLabel>
                        <FormControl>
                          <Select value={field.value.toString()} onValueChange={(val) => field.onChange(parseInt(val))}>
                            <SelectTrigger data-testid="select-passengers">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                                <SelectItem key={num} value={num.toString()}>
                                  {num} {num === 1 ? "Passenger" : "Passengers"}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button 
                    type="submit" 
                    size="lg"
                    className="px-12 py-4 text-lg"
                    disabled={searchMutation.isPending}
                    data-testid="button-search-flights"
                  >
                    {searchMutation.isPending ? (
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    ) : (
                      <Search className="mr-2 h-5 w-5" />
                    )}
                    Search Flights
                  </Button>
                  <Button 
                    type="button"
                    variant="secondary"
                    size="lg"
                    className="px-8 py-4"
                    data-testid="button-advanced-search"
                  >
                    Advanced Search
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
