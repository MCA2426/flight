import { 
  flights, 
  airports, 
  aircraft, 
  passengers, 
  bookings,
  users,
  type User, 
  type InsertUser,
  type Flight,
  type InsertFlight,
  type Airport,
  type InsertAirport,
  type Aircraft,
  type InsertAircraft,
  type Passenger,
  type InsertPassenger,
  type Booking,
  type InsertBooking,
  type FlightWithRelations,
  type BookingWithRelations,
  type FlightSearch
} from "@shared/schema";
import { db } from "./db";
import { eq, and, gte, like, desc, sql } from "drizzle-orm";
import { randomUUID } from "crypto";

export interface IStorage {
  // User management
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Airport management
  getAirports(): Promise<Airport[]>;
  getAirport(id: string): Promise<Airport | undefined>;
  getAirportByCode(code: string): Promise<Airport | undefined>;
  createAirport(airport: InsertAirport): Promise<Airport>;

  // Aircraft management
  getAircraft(): Promise<Aircraft[]>;
  getAircraftById(id: string): Promise<Aircraft | undefined>;
  createAircraft(aircraft: InsertAircraft): Promise<Aircraft>;

  // Flight management
  getFlights(): Promise<FlightWithRelations[]>;
  getFlight(id: string): Promise<FlightWithRelations | undefined>;
  searchFlights(search: FlightSearch): Promise<FlightWithRelations[]>;
  createFlight(flight: InsertFlight): Promise<Flight>;
  updateFlight(id: string, flight: Partial<InsertFlight>): Promise<Flight>;
  deleteFlight(id: string): Promise<void>;

  // Passenger management
  getPassengers(): Promise<Passenger[]>;
  getPassenger(id: string): Promise<Passenger | undefined>;
  createPassenger(passenger: InsertPassenger): Promise<Passenger>;

  // Booking management
  getBookings(): Promise<BookingWithRelations[]>;
  getBooking(id: string): Promise<BookingWithRelations | undefined>;
  getBookingsByFlight(flightId: string): Promise<BookingWithRelations[]>;
  createBooking(booking: InsertBooking): Promise<Booking>;
  updateBooking(id: string, booking: Partial<InsertBooking>): Promise<Booking>;
  cancelBooking(id: string): Promise<void>;

  // Dashboard metrics
  getDashboardMetrics(): Promise<{
    totalFlights: number;
    activeBookings: number;
    todayRevenue: number;
    loadFactor: number;
  }>;
}

export class DatabaseStorage implements IStorage {
  // User management
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  // Airport management
  async getAirports(): Promise<Airport[]> {
    return await db.select().from(airports);
  }

  async getAirport(id: string): Promise<Airport | undefined> {
    const [airport] = await db.select().from(airports).where(eq(airports.id, id));
    return airport || undefined;
  }

  async getAirportByCode(code: string): Promise<Airport | undefined> {
    const [airport] = await db.select().from(airports).where(eq(airports.code, code));
    return airport || undefined;
  }

  async createAirport(airport: InsertAirport): Promise<Airport> {
    const [created] = await db.insert(airports).values(airport).returning();
    return created;
  }

  // Aircraft management
  async getAircraft(): Promise<Aircraft[]> {
    return await db.select().from(aircraft);
  }

  async getAircraftById(id: string): Promise<Aircraft | undefined> {
    const [plane] = await db.select().from(aircraft).where(eq(aircraft.id, id));
    return plane || undefined;
  }

  async createAircraft(insertAircraft: InsertAircraft): Promise<Aircraft> {
    const [created] = await db.insert(aircraft).values(insertAircraft).returning();
    return created;
  }

  // Flight management
  async getFlights(): Promise<FlightWithRelations[]> {
    return await db.query.flights.findMany({
      with: {
        origin: true,
        destination: true,
        aircraft: true,
        bookings: true,
      },
      orderBy: [desc(flights.departureDate), flights.departureTime],
    });
  }

  async getFlight(id: string): Promise<FlightWithRelations | undefined> {
    return await db.query.flights.findFirst({
      where: eq(flights.id, id),
      with: {
        origin: true,
        destination: true,
        aircraft: true,
        bookings: true,
      },
    });
  }

  async searchFlights(search: FlightSearch): Promise<FlightWithRelations[]> {
    return await db.query.flights.findMany({
      where: and(
        eq(flights.originId, search.origin),
        eq(flights.destinationId, search.destination),
        gte(flights.departureDate, search.departureDate),
        eq(flights.status, "active")
      ),
      with: {
        origin: true,
        destination: true,
        aircraft: true,
        bookings: true,
      },
      orderBy: [flights.departureTime],
    });
  }

  async createFlight(flight: InsertFlight): Promise<Flight> {
    const [created] = await db.insert(flights).values(flight).returning();
    return created;
  }

  async updateFlight(id: string, flight: Partial<InsertFlight>): Promise<Flight> {
    const [updated] = await db.update(flights).set(flight).where(eq(flights.id, id)).returning();
    return updated;
  }

  async deleteFlight(id: string): Promise<void> {
    await db.delete(flights).where(eq(flights.id, id));
  }

  // Passenger management
  async getPassengers(): Promise<Passenger[]> {
    return await db.select().from(passengers).orderBy(desc(passengers.createdAt));
  }

  async getPassenger(id: string): Promise<Passenger | undefined> {
    const [passenger] = await db.select().from(passengers).where(eq(passengers.id, id));
    return passenger || undefined;
  }

  async createPassenger(passenger: InsertPassenger): Promise<Passenger> {
    const [created] = await db.insert(passengers).values(passenger).returning();
    return created;
  }

  // Booking management
  async getBookings(): Promise<BookingWithRelations[]> {
    return await db.query.bookings.findMany({
      with: {
        flight: {
          with: {
            origin: true,
            destination: true,
            aircraft: true,
          },
        },
        passenger: true,
      },
      orderBy: [desc(bookings.createdAt)],
    });
  }

  async getBooking(id: string): Promise<BookingWithRelations | undefined> {
    return await db.query.bookings.findFirst({
      where: eq(bookings.id, id),
      with: {
        flight: {
          with: {
            origin: true,
            destination: true,
            aircraft: true,
          },
        },
        passenger: true,
      },
    });
  }

  async getBookingsByFlight(flightId: string): Promise<BookingWithRelations[]> {
    return await db.query.bookings.findMany({
      where: eq(bookings.flightId, flightId),
      with: {
        flight: {
          with: {
            origin: true,
            destination: true,
            aircraft: true,
          },
        },
        passenger: true,
      },
    });
  }

  async createBooking(booking: InsertBooking): Promise<Booking> {
    // Generate booking reference
    const bookingReference = Math.random().toString(36).substring(2, 8).toUpperCase();
    const [created] = await db.insert(bookings).values({
      ...booking,
      bookingReference,
    }).returning();
    return created;
  }

  async updateBooking(id: string, booking: Partial<InsertBooking>): Promise<Booking> {
    const [updated] = await db.update(bookings).set(booking).where(eq(bookings.id, id)).returning();
    return updated;
  }

  async cancelBooking(id: string): Promise<void> {
    await db.update(bookings).set({ status: "cancelled" }).where(eq(bookings.id, id));
  }

  // Dashboard metrics
  async getDashboardMetrics(): Promise<{
    totalFlights: number;
    activeBookings: number;
    todayRevenue: number;
    loadFactor: number;
  }> {
    const today = new Date().toISOString().split('T')[0];
    
    const totalFlights = await db.select({ count: sql<number>`count(*)` }).from(flights);
    const activeBookings = await db.select({ count: sql<number>`count(*)` }).from(bookings).where(eq(bookings.status, "confirmed"));
    const todayRevenue = await db.select({ 
      total: sql<number>`COALESCE(SUM(${bookings.price}), 0)` 
    }).from(bookings).where(eq(sql`DATE(${bookings.createdAt})`, today));
    
    // Calculate load factor (simplified - average bookings per flight)
    const totalSeats = await db.select({ 
      total: sql<number>`SUM(${aircraft.economySeats} + ${aircraft.businessSeats} + ${aircraft.firstClassSeats})` 
    }).from(aircraft);
    
    return {
      totalFlights: totalFlights[0]?.count || 0,
      activeBookings: activeBookings[0]?.count || 0,
      todayRevenue: todayRevenue[0]?.total || 0,
      loadFactor: Math.round(((activeBookings[0]?.count || 0) / (totalSeats[0]?.total || 1)) * 100),
    };
  }
}

export const storage = new DatabaseStorage();
