# Overview

SkyLine Airways is a comprehensive flight booking and management system built with React, Express, and PostgreSQL. The application provides a modern web interface for customers to search and book flights across different service classes (Economy, Business, First Class), while offering administrators a full dashboard for managing flights, aircraft, airports, and bookings. The system handles the complete flight booking lifecycle from search to confirmation, with support for multiple airports across India.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The client-side application is built with React and TypeScript, utilizing a modern component-based architecture. The UI leverages shadcn/ui components with Radix UI primitives for accessibility and consistent design patterns. The application uses Wouter for client-side routing and TanStack Query for server state management and caching. The frontend follows a modular structure with separate pages for different booking classes and administrative functions.

## Backend Architecture
The server implements a RESTful API using Express.js with TypeScript. The application follows a layered architecture with clear separation between routes, storage logic, and database access. The storage layer abstracts database operations through a well-defined interface, making the system maintainable and testable. API endpoints are organized by functionality (flights, airports, aircraft, bookings, passengers) with proper input validation using Zod schemas.

## Data Storage Solutions
The system uses PostgreSQL as the primary database with Drizzle ORM for type-safe database operations. The database schema includes tables for users, airports, aircraft, flights, passengers, and bookings with proper relationships and constraints. Neon is used as the serverless PostgreSQL provider, offering scalable database hosting. Database migrations are managed through Drizzle Kit for schema version control.

## Authentication and Authorization
The application implements role-based access control with user and admin roles. Session management uses PostgreSQL session storage through connect-pg-simple. The system distinguishes between customer-facing booking functionality and administrative management features.

## External Dependencies
- **Neon Database**: Serverless PostgreSQL hosting for production database needs
- **Radix UI**: Comprehensive primitive components for accessible UI development
- **TanStack Query**: Advanced server state management with caching and synchronization
- **Drizzle ORM**: Type-safe database operations with PostgreSQL
- **Tailwind CSS**: Utility-first CSS framework for responsive design
- **React Hook Form**: Form state management with validation
- **Zod**: Schema validation for type-safe data handling
- **Date-fns**: Date manipulation and formatting utilities