import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertFlightSchema, 
  insertPassengerSchema, 
  insertBookingSchema,
  flightSearchSchema,
  insertAirportSchema,
  insertAircraftSchema
} from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Authentication routes
  app.post("/api/auth/admin-login", async (req, res) => {
    try {
      const { username, password } = req.body;
      
      // Simple admin authentication (in production, use proper password hashing)
      if (username === "admin" && password === "admin123") {
        const token = Math.random().toString(36).substring(2, 15);
        res.json({ 
          success: true, 
          token,
          message: "Login successful" 
        });
      } else {
        res.status(401).json({ 
          success: false, 
          message: "Invalid username or password" 
        });
      }
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        message: "Login failed" 
      });
    }
  });

  app.post("/api/auth/admin-logout", async (req, res) => {
    try {
      res.json({ success: true, message: "Logout successful" });
    } catch (error) {
      res.status(500).json({ success: false, message: "Logout failed" });
    }
  });

  // Airport routes
  app.get("/api/airports", async (req, res) => {
    try {
      const airports = await storage.getAirports();
      res.json(airports);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch airports" });
    }
  });

  app.post("/api/airports", async (req, res) => {
    try {
      const validatedData = insertAirportSchema.parse(req.body);
      const airport = await storage.createAirport(validatedData);
      res.status(201).json(airport);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid airport data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create airport" });
      }
    }
  });

  // Aircraft routes
  app.get("/api/aircraft", async (req, res) => {
    try {
      const aircraftList = await storage.getAircraft();
      res.json(aircraftList);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch aircraft" });
    }
  });

  app.post("/api/aircraft", async (req, res) => {
    try {
      const validatedData = insertAircraftSchema.parse(req.body);
      const aircraft = await storage.createAircraft(validatedData);
      res.status(201).json(aircraft);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid aircraft data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create aircraft" });
      }
    }
  });

  // Flight routes
  app.get("/api/flights", async (req, res) => {
    try {
      const flights = await storage.getFlights();
      res.json(flights);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch flights" });
    }
  });

  app.get("/api/flights/:id", async (req, res) => {
    try {
      const flight = await storage.getFlight(req.params.id);
      if (!flight) {
        return res.status(404).json({ message: "Flight not found" });
      }
      res.json(flight);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch flight" });
    }
  });

  app.post("/api/flights/search", async (req, res) => {
    try {
      const searchData = flightSearchSchema.parse(req.body);
      const flights = await storage.searchFlights(searchData);
      res.json(flights);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid search parameters", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to search flights" });
      }
    }
  });

  app.post("/api/flights", async (req, res) => {
    try {
      const validatedData = insertFlightSchema.parse(req.body);
      const flight = await storage.createFlight(validatedData);
      res.status(201).json(flight);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid flight data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create flight" });
      }
    }
  });

  app.put("/api/flights/:id", async (req, res) => {
    try {
      const validatedData = insertFlightSchema.partial().parse(req.body);
      const flight = await storage.updateFlight(req.params.id, validatedData);
      res.json(flight);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid flight data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to update flight" });
      }
    }
  });

  app.delete("/api/flights/:id", async (req, res) => {
    try {
      await storage.deleteFlight(req.params.id);
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to delete flight" });
    }
  });

  // Passenger routes
  app.get("/api/passengers", async (req, res) => {
    try {
      const passengers = await storage.getPassengers();
      res.json(passengers);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch passengers" });
    }
  });

  app.post("/api/passengers", async (req, res) => {
    try {
      const validatedData = insertPassengerSchema.parse(req.body);
      const passenger = await storage.createPassenger(validatedData);
      res.status(201).json(passenger);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid passenger data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create passenger" });
      }
    }
  });

  // Booking routes
  app.get("/api/bookings", async (req, res) => {
    try {
      const bookings = await storage.getBookings();
      res.json(bookings);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch bookings" });
    }
  });

  app.get("/api/bookings/:id", async (req, res) => {
    try {
      const booking = await storage.getBooking(req.params.id);
      if (!booking) {
        return res.status(404).json({ message: "Booking not found" });
      }
      res.json(booking);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch booking" });
    }
  });

  app.post("/api/bookings", async (req, res) => {
    try {
      const validatedData = insertBookingSchema.parse(req.body);
      const booking = await storage.createBooking(validatedData);
      res.status(201).json(booking);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid booking data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create booking" });
      }
    }
  });

  app.put("/api/bookings/:id", async (req, res) => {
    try {
      const validatedData = insertBookingSchema.partial().parse(req.body);
      const booking = await storage.updateBooking(req.params.id, validatedData);
      res.json(booking);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid booking data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to update booking" });
      }
    }
  });

  app.delete("/api/bookings/:id", async (req, res) => {
    try {
      await storage.cancelBooking(req.params.id);
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to cancel booking" });
    }
  });

  // Dashboard metrics
  app.get("/api/dashboard/metrics", async (req, res) => {
    try {
      const metrics = await storage.getDashboardMetrics();
      res.json(metrics);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch dashboard metrics" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
