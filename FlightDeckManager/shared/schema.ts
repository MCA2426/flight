import { sql, relations } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, decimal, boolean, date, time } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  role: text("role").notNull().default("user"), // 'admin' or 'user'
});

export const airports = pgTable("airports", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  code: varchar("code", { length: 3 }).notNull().unique(),
  name: text("name").notNull(),
  city: text("city").notNull(),
  country: text("country").notNull().default("India"),
});

export const aircraft = pgTable("aircraft", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  type: text("type").notNull(),
  model: text("model").notNull(),
  economySeats: integer("economy_seats").notNull(),
  businessSeats: integer("business_seats").notNull().default(0),
  firstClassSeats: integer("first_class_seats").notNull().default(0),
});

export const flights = pgTable("flights", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  flightNumber: varchar("flight_number", { length: 10 }).notNull().unique(),
  originId: varchar("origin_id").notNull().references(() => airports.id),
  destinationId: varchar("destination_id").notNull().references(() => airports.id),
  aircraftId: varchar("aircraft_id").notNull().references(() => aircraft.id),
  departureDate: date("departure_date").notNull(),
  departureTime: time("departure_time").notNull(),
  arrivalDate: date("arrival_date").notNull(),
  arrivalTime: time("arrival_time").notNull(),
  economyPrice: decimal("economy_price", { precision: 10, scale: 2 }).notNull(),
  businessPrice: decimal("business_price", { precision: 10, scale: 2 }),
  firstClassPrice: decimal("first_class_price", { precision: 10, scale: 2 }),
  status: text("status").notNull().default("active"), // 'active', 'delayed', 'cancelled'
  createdAt: timestamp("created_at").defaultNow(),
});

export const passengers = pgTable("passengers", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  dateOfBirth: date("date_of_birth").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const bookings = pgTable("bookings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  flightId: varchar("flight_id").notNull().references(() => flights.id),
  passengerId: varchar("passenger_id").notNull().references(() => passengers.id),
  classType: text("class_type").notNull(), // 'economy', 'business', 'first'
  seatNumber: varchar("seat_number", { length: 5 }),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  status: text("status").notNull().default("confirmed"), // 'confirmed', 'cancelled', 'checked-in'
  bookingReference: varchar("booking_reference", { length: 6 }).notNull().unique(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Relations
export const flightRelations = relations(flights, ({ one, many }) => ({
  origin: one(airports, {
    fields: [flights.originId],
    references: [airports.id],
    relationName: "flightOrigin",
  }),
  destination: one(airports, {
    fields: [flights.destinationId],
    references: [airports.id],
    relationName: "flightDestination",
  }),
  aircraft: one(aircraft, {
    fields: [flights.aircraftId],
    references: [aircraft.id],
  }),
  bookings: many(bookings),
}));

export const airportRelations = relations(airports, ({ many }) => ({
  originFlights: many(flights, { relationName: "flightOrigin" }),
  destinationFlights: many(flights, { relationName: "flightDestination" }),
}));

export const aircraftRelations = relations(aircraft, ({ many }) => ({
  flights: many(flights),
}));

export const bookingRelations = relations(bookings, ({ one }) => ({
  flight: one(flights, {
    fields: [bookings.flightId],
    references: [flights.id],
  }),
  passenger: one(passengers, {
    fields: [bookings.passengerId],
    references: [passengers.id],
  }),
}));

export const passengerRelations = relations(passengers, ({ many }) => ({
  bookings: many(bookings),
}));

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
});

export const insertAirportSchema = createInsertSchema(airports).omit({
  id: true,
});

export const insertAircraftSchema = createInsertSchema(aircraft).omit({
  id: true,
});

export const insertFlightSchema = createInsertSchema(flights).omit({
  id: true,
  createdAt: true,
});

export const insertPassengerSchema = createInsertSchema(passengers).omit({
  id: true,
  createdAt: true,
});

export const insertBookingSchema = createInsertSchema(bookings).omit({
  id: true,
  createdAt: true,
  bookingReference: true,
});

// Flight search schema
export const flightSearchSchema = z.object({
  origin: z.string().min(1, "Origin is required"),
  destination: z.string().min(1, "Destination is required"),
  departureDate: z.string().min(1, "Departure date is required"),
  returnDate: z.string().optional(),
  passengers: z.number().min(1).max(9),
  classType: z.enum(["economy", "business", "first"]).optional(),
});

// Types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertAirport = z.infer<typeof insertAirportSchema>;
export type Airport = typeof airports.$inferSelect;

export type InsertAircraft = z.infer<typeof insertAircraftSchema>;
export type Aircraft = typeof aircraft.$inferSelect;

export type InsertFlight = z.infer<typeof insertFlightSchema>;
export type Flight = typeof flights.$inferSelect;

export type InsertPassenger = z.infer<typeof insertPassengerSchema>;
export type Passenger = typeof passengers.$inferSelect;

export type InsertBooking = z.infer<typeof insertBookingSchema>;
export type Booking = typeof bookings.$inferSelect;

export type FlightSearch = z.infer<typeof flightSearchSchema>;

// Extended types with relations
export type FlightWithRelations = Flight & {
  origin: Airport;
  destination: Airport;
  aircraft: Aircraft;
  bookings?: Booking[];
};

export type BookingWithRelations = Booking & {
  flight: FlightWithRelations;
  passenger: Passenger;
};
