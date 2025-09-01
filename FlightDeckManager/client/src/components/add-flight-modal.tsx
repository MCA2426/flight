import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2, Plus } from "lucide-react";
import { insertFlightSchema, type InsertFlight } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface AddFlightModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export default function AddFlightModal({ isOpen, onClose, onSuccess }: AddFlightModalProps) {
  const { toast } = useToast();

  const { data: airports = [] } = useQuery({
    queryKey: ["/api/airports"],
  });

  const { data: aircraft = [] } = useQuery({
    queryKey: ["/api/aircraft"],
  });

  const form = useForm<InsertFlight>({
    resolver: zodResolver(insertFlightSchema),
    defaultValues: {
      flightNumber: "",
      originId: "",
      destinationId: "",
      aircraftId: "",
      departureDate: "",
      departureTime: "",
      arrivalDate: "",
      arrivalTime: "",
      economyPrice: "0",
      businessPrice: "0", 
      firstClassPrice: "0",
      status: "active",
    },
  });

  const addFlightMutation = useMutation({
    mutationFn: async (data: InsertFlight) => {
      const response = await apiRequest("POST", "/api/flights", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Flight added successfully",
        description: "The new flight has been added to the system",
      });
      form.reset();
      onSuccess();
    },
    onError: (error) => {
      toast({
        title: "Failed to add flight",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertFlight) => {
    addFlightMutation.mutate(data);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto" data-testid="modal-add-flight">
        <DialogHeader>
          <DialogTitle data-testid="text-modal-title">Add New Flight</DialogTitle>
        </DialogHeader>
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="flightNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Flight Number *</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="e.g., SL 6E-2435" 
                        {...field}
                        data-testid="input-flight-number"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="aircraftId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Aircraft Type *</FormLabel>
                    <FormControl>
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger data-testid="select-aircraft">
                          <SelectValue placeholder="Select Aircraft" />
                        </SelectTrigger>
                        <SelectContent>
                          {aircraft.map((plane: any) => (
                            <SelectItem key={plane.id} value={plane.id}>
                              {plane.type} {plane.model}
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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="originId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Origin Airport *</FormLabel>
                    <FormControl>
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger data-testid="select-origin-airport">
                          <SelectValue placeholder="Select Origin" />
                        </SelectTrigger>
                        <SelectContent>
                          {airports.map((airport: any) => (
                            <SelectItem key={airport.id} value={airport.id}>
                              {airport.city} ({airport.code})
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
                name="destinationId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Destination Airport *</FormLabel>
                    <FormControl>
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger data-testid="select-destination-airport">
                          <SelectValue placeholder="Select Destination" />
                        </SelectTrigger>
                        <SelectContent>
                          {airports.map((airport: any) => (
                            <SelectItem key={airport.id} value={airport.id}>
                              {airport.city} ({airport.code})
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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="departureDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Departure Date *</FormLabel>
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
                name="arrivalDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Arrival Date *</FormLabel>
                    <FormControl>
                      <Input 
                        type="date" 
                        {...field}
                        min={form.watch("departureDate") || new Date().toISOString().split('T')[0]}
                        data-testid="input-arrival-date"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="departureTime"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Departure Time *</FormLabel>
                    <FormControl>
                      <Input 
                        type="time" 
                        {...field}
                        data-testid="input-departure-time"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="arrivalTime"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Arrival Time *</FormLabel>
                    <FormControl>
                      <Input 
                        type="time" 
                        {...field}
                        data-testid="input-arrival-time"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <FormField
                control={form.control}
                name="economyPrice"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Economy Price (₹) *</FormLabel>
                    <FormControl>
                      <Input 
                        type="number" 
                        placeholder="5000"
                        {...field}
                        data-testid="input-economy-price"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="businessPrice"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Business Price (₹)</FormLabel>
                    <FormControl>
                      <Input 
                        type="number" 
                        placeholder="25000"
                        {...field}
                        data-testid="input-business-price"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="firstClassPrice"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>First Class Price (₹)</FormLabel>
                    <FormControl>
                      <Input 
                        type="number" 
                        placeholder="45000"
                        {...field}
                        data-testid="input-first-price"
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
                onClick={onClose}
                data-testid="button-cancel-add-flight"
              >
                Cancel
              </Button>
              <Button 
                type="submit" 
                className="flex-1"
                disabled={addFlightMutation.isPending}
                data-testid="button-submit-add-flight"
              >
                {addFlightMutation.isPending ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Plus className="mr-2 h-4 w-4" />
                )}
                Add Flight
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
