import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { 
  Plane, 
  Plus, 
  Edit, 
  Eye, 
  Trash2, 
  TrendingUp, 
  TicketCheck, 
  IndianRupee, 
  BarChart3,
  Users,
  Loader2,
  LogOut,
  Shield
} from "lucide-react";
import { formatIndianCurrency } from "@/lib/currency";
import AddFlightModal from "./add-flight-modal";
import { useAdmin } from "@/contexts/admin-context";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { FlightWithRelations } from "@shared/schema";

export default function AdminDashboard() {
  const [searchTerm, setSearchTerm] = useState("");
  const [routeFilter, setRouteFilter] = useState("");
  const [isAddFlightOpen, setIsAddFlightOpen] = useState(false);
  const { logout } = useAdmin();
  const { toast } = useToast();

  const { data: metrics, isLoading: metricsLoading } = useQuery({
    queryKey: ["/api/dashboard/metrics"],
  });

  const { data: flights = [], isLoading: flightsLoading, refetch: refetchFlights } = useQuery({
    queryKey: ["/api/flights"],
  });

  const { data: bookings = [], isLoading: bookingsLoading } = useQuery({
    queryKey: ["/api/bookings"], 
  });

  const { data: passengers = [], isLoading: passengersLoading } = useQuery({
    queryKey: ["/api/passengers"],
  });

  const filteredFlights = flights.filter((flight: FlightWithRelations) => {
    const matchesSearch = flight.flightNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         flight.origin.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         flight.destination.city.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesRoute = !routeFilter || 
                        `${flight.origin.code}-${flight.destination.code}` === routeFilter;
    
    return matchesSearch && matchesRoute;
  });

  const deleteFlightMutation = useMutation({
    mutationFn: async (flightId: string) => {
      const response = await apiRequest("DELETE", `/api/flights/${flightId}`);
      return response;
    },
    onSuccess: () => {
      toast({
        title: "Flight deleted",
        description: "Flight has been successfully removed",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/flights"] });
      queryClient.invalidateQueries({ queryKey: ["/api/dashboard/metrics"] });
    },
    onError: (error) => {
      toast({
        title: "Delete failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleDeleteFlight = (flightId: string, flightNumber: string) => {
    if (confirm(`Are you sure you want to delete flight ${flightNumber}? This action cannot be undone.`)) {
      deleteFlightMutation.mutate(flightId);
    }
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, string> = {
      active: "bg-green-100 text-green-800",
      delayed: "bg-yellow-100 text-yellow-800", 
      cancelled: "bg-red-100 text-red-800"
    };
    return variants[status] || variants.active;
  };

  return (
    <div className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Shield className="h-8 w-8 text-primary" />
              <h2 className="text-3xl font-bold text-foreground" data-testid="text-admin-title">
                Admin Dashboard
              </h2>
            </div>
            <p className="text-muted-foreground" data-testid="text-admin-subtitle">
              Manage flights, bookings, and system operations
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button 
              onClick={() => setIsAddFlightOpen(true)}
              data-testid="button-add-flight"
            >
              <Plus className="mr-2 h-4 w-4" />
              Add New Flight
            </Button>
            <Button 
              variant="outline"
              onClick={logout}
              data-testid="button-admin-logout"
            >
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </div>
        </div>

        {/* Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Total Flights</p>
                  <p className="text-3xl font-bold text-foreground" data-testid="text-total-flights">
                    {metricsLoading ? <Loader2 className="h-8 w-8 animate-spin" /> : metrics?.totalFlights || 0}
                  </p>
                </div>
                <div className="bg-primary/10 p-3 rounded-full">
                  <Plane className="text-primary h-6 w-6" />
                </div>
              </div>
              <div className="mt-4 flex items-center text-sm">
                <TrendingUp className="text-green-600 h-4 w-4 mr-1" />
                <span className="text-green-600 font-medium">+12%</span>
                <span className="text-muted-foreground ml-1">vs last month</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Active Bookings</p>
                  <p className="text-3xl font-bold text-foreground" data-testid="text-active-bookings">
                    {metricsLoading ? <Loader2 className="h-8 w-8 animate-spin" /> : metrics?.activeBookings || 0}
                  </p>
                </div>
                <div className="bg-accent/10 p-3 rounded-full">
                  <TicketCheck className="text-accent h-6 w-6" />
                </div>
              </div>
              <div className="mt-4 flex items-center text-sm">
                <TrendingUp className="text-green-600 h-4 w-4 mr-1" />
                <span className="text-green-600 font-medium">+8%</span>
                <span className="text-muted-foreground ml-1">vs last week</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Revenue Today</p>
                  <p className="text-3xl font-bold text-foreground" data-testid="text-today-revenue">
                    {metricsLoading ? <Loader2 className="h-8 w-8 animate-spin" /> : formatIndianCurrency(metrics?.todayRevenue || 0)}
                  </p>
                </div>
                <div className="bg-green-100 p-3 rounded-full">
                  <IndianRupee className="text-green-600 h-6 w-6" />
                </div>
              </div>
              <div className="mt-4 flex items-center text-sm">
                <TrendingUp className="text-green-600 h-4 w-4 mr-1" />
                <span className="text-green-600 font-medium">+24%</span>
                <span className="text-muted-foreground ml-1">vs yesterday</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Load Factor</p>
                  <p className="text-3xl font-bold text-foreground" data-testid="text-load-factor">
                    {metricsLoading ? <Loader2 className="h-8 w-8 animate-spin" /> : `${metrics?.loadFactor || 0}%`}
                  </p>
                </div>
                <div className="bg-blue-100 p-3 rounded-full">
                  <BarChart3 className="text-blue-600 h-6 w-6" />
                </div>
              </div>
              <div className="mt-4 flex items-center text-sm">
                <TrendingUp className="text-green-600 h-4 w-4 mr-1" />
                <span className="text-green-600 font-medium">+3%</span>
                <span className="text-muted-foreground ml-1">vs last month</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Admin Tabs */}
        <Card>
          <Tabs defaultValue="flights" className="w-full">
            <CardHeader>
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="flights" data-testid="tab-flights">
                  <Plane className="mr-2 h-4 w-4" />
                  Flight Management
                </TabsTrigger>
                <TabsTrigger value="bookings" data-testid="tab-bookings">
                  <TicketCheck className="mr-2 h-4 w-4" />
                  Bookings
                </TabsTrigger>
                <TabsTrigger value="passengers" data-testid="tab-passengers">
                  <Users className="mr-2 h-4 w-4" />
                  Passengers
                </TabsTrigger>
                <TabsTrigger value="pricing" data-testid="tab-pricing">
                  <IndianRupee className="mr-2 h-4 w-4" />
                  Pricing
                </TabsTrigger>
              </TabsList>
            </CardHeader>

            <TabsContent value="flights">
              <CardContent>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
                  <h3 className="text-lg font-semibold text-foreground">Flight Operations</h3>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Input 
                      placeholder="Search flights..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full sm:w-auto"
                      data-testid="input-search-flights"
                    />
                    <Select value={routeFilter} onValueChange={setRouteFilter}>
                      <SelectTrigger className="w-full sm:w-40" data-testid="select-route-filter">
                        <SelectValue placeholder="All Routes" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="">All Routes</SelectItem>
                        <SelectItem value="DEL-BOM">Delhi - Mumbai</SelectItem>
                        <SelectItem value="BOM-BLR">Mumbai - Bangalore</SelectItem>
                        <SelectItem value="DEL-BLR">Delhi - Bangalore</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  {flightsLoading ? (
                    <div className="text-center py-8">
                      <Loader2 className="h-8 w-8 animate-spin mx-auto" />
                    </div>
                  ) : (
                    <table className="w-full" data-testid="table-flights">
                      <thead className="bg-muted">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Flight No.</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Route</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Schedule</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Aircraft</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Price (₹)</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Status</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="bg-card divide-y divide-border">
                        {filteredFlights.map((flight: FlightWithRelations) => (
                          <tr key={flight.id} className="hover:bg-muted/50 transition-colors">
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-foreground" data-testid={`text-flight-number-${flight.id}`}>
                              {flight.flightNumber}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground" data-testid={`text-route-${flight.id}`}>
                              {flight.origin.code} → {flight.destination.code}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground" data-testid={`text-schedule-${flight.id}`}>
                              {flight.departureTime} - {flight.arrivalTime}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground" data-testid={`text-aircraft-${flight.id}`}>
                              {flight.aircraft.type} {flight.aircraft.model}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground" data-testid={`text-price-${flight.id}`}>
                              {formatIndianCurrency(Number(flight.economyPrice))}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <Badge 
                                className={getStatusBadge(flight.status)}
                                data-testid={`badge-status-${flight.id}`}
                              >
                                {flight.status.charAt(0).toUpperCase() + flight.status.slice(1)}
                              </Badge>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground">
                              <div className="flex space-x-2">
                                <Button variant="ghost" size="sm" data-testid={`button-edit-${flight.id}`}>
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm" data-testid={`button-view-${flight.id}`}>
                                  <Eye className="h-4 w-4" />
                                </Button>
                                <Button 
                                  variant="ghost" 
                                  size="sm" 
                                  onClick={() => handleDeleteFlight(flight.id, flight.flightNumber)}
                                  disabled={deleteFlightMutation.isPending}
                                  data-testid={`button-delete-${flight.id}`}
                                >
                                  {deleteFlightMutation.isPending ? (
                                    <Loader2 className="h-4 w-4 animate-spin text-destructive" />
                                  ) : (
                                    <Trash2 className="h-4 w-4 text-destructive" />
                                  )}
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </CardContent>
            </TabsContent>

            <TabsContent value="bookings">
              <CardContent>
                <div className="overflow-x-auto">
                  {bookingsLoading ? (
                    <div className="text-center py-8">
                      <Loader2 className="h-8 w-8 animate-spin mx-auto" />
                    </div>
                  ) : (
                    <table className="w-full" data-testid="table-bookings">
                      <thead className="bg-muted">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Booking Ref</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Passenger</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Flight</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Class</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Price</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Status</th>
                        </tr>
                      </thead>
                      <tbody className="bg-card divide-y divide-border">
                        {bookings.map((booking: any) => (
                          <tr key={booking.id} className="hover:bg-muted/50 transition-colors">
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-foreground" data-testid={`text-booking-ref-${booking.id}`}>
                              {booking.bookingReference}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground" data-testid={`text-passenger-${booking.id}`}>
                              {booking.passenger.firstName} {booking.passenger.lastName}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground" data-testid={`text-flight-${booking.id}`}>
                              {booking.flight.flightNumber}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground" data-testid={`text-class-${booking.id}`}>
                              {booking.classType.charAt(0).toUpperCase() + booking.classType.slice(1)}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground" data-testid={`text-booking-price-${booking.id}`}>
                              {formatIndianCurrency(Number(booking.price))}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <Badge 
                                className={getStatusBadge(booking.status)}
                                data-testid={`badge-booking-status-${booking.id}`}
                              >
                                {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                              </Badge>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </CardContent>
            </TabsContent>

            <TabsContent value="passengers">
              <CardContent>
                <div className="overflow-x-auto">
                  {passengersLoading ? (
                    <div className="text-center py-8">
                      <Loader2 className="h-8 w-8 animate-spin mx-auto" />
                    </div>
                  ) : (
                    <table className="w-full" data-testid="table-passengers">
                      <thead className="bg-muted">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Name</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Email</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Phone</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Date of Birth</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Bookings</th>
                        </tr>
                      </thead>
                      <tbody className="bg-card divide-y divide-border">
                        {passengers.map((passenger: any) => (
                          <tr key={passenger.id} className="hover:bg-muted/50 transition-colors">
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-foreground" data-testid={`text-passenger-name-${passenger.id}`}>
                              {passenger.firstName} {passenger.lastName}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground" data-testid={`text-passenger-email-${passenger.id}`}>
                              {passenger.email}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground" data-testid={`text-passenger-phone-${passenger.id}`}>
                              {passenger.phone}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground" data-testid={`text-passenger-dob-${passenger.id}`}>
                              {new Date(passenger.dateOfBirth).toLocaleDateString('en-IN')}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground" data-testid={`text-passenger-bookings-${passenger.id}`}>
                              {passenger.bookings?.length || 0}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </CardContent>
            </TabsContent>

            <TabsContent value="pricing">
              <CardContent>
                <div className="text-center py-8">
                  <h3 className="text-lg font-medium text-muted-foreground">Pricing Management</h3>
                  <p className="text-muted-foreground mt-2">Dynamic pricing controls coming soon</p>
                </div>
              </CardContent>
            </TabsContent>
          </Tabs>
        </Card>

        <AddFlightModal 
          isOpen={isAddFlightOpen}
          onClose={() => setIsAddFlightOpen(false)}
          onSuccess={() => {
            refetchFlights();
            setIsAddFlightOpen(false);
          }}
        />
      </div>
    </div>
  );
}

function getStatusBadge(status: string) {
  const variants: Record<string, string> = {
    active: "bg-green-100 text-green-800",
    delayed: "bg-yellow-100 text-yellow-800",
    cancelled: "bg-red-100 text-red-800"
  };
  return variants[status] || variants.active;
}
