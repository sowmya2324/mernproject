# Overview

TaskFlow Vista is a full-stack task management application built with React, Express, and PostgreSQL. The application provides users with comprehensive task tracking, mentor collaboration, and communication features. It follows a modern full-stack architecture with a TypeScript-based Express backend serving a React frontend, using Drizzle ORM for database operations and shadcn/ui for the user interface components.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite as the build tool
- **UI Library**: shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming
- **State Management**: TanStack Query (React Query) for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Forms**: React Hook Form with Zod validation
- **Authentication**: JWT-based authentication with local storage persistence

## Backend Architecture
- **Runtime**: Node.js with Express framework
- **Language**: TypeScript with ES modules
- **Database ORM**: Drizzle ORM for type-safe database operations
- **Authentication**: JWT tokens with bcrypt for password hashing
- **API Design**: RESTful API with consistent error handling middleware
- **Development**: Hot reload with Vite integration for seamless development experience

## Database Schema Design
The application uses PostgreSQL with the following core entities:
- **Users**: Authentication and profile management with roles
- **Tasks**: Comprehensive task tracking with status, priority, progress, and time management
- **Mentors**: Mentor profiles with ratings and specialties
- **Messages**: Direct messaging system between users

## Authentication & Authorization
- JWT-based stateless authentication
- Password hashing using bcrypt
- Protected routes with middleware verification
- Role-based access control through user roles
- Client-side authentication context for state management

## Development Environment
- **Monorepo Structure**: Unified codebase with client, server, and shared directories
- **Build Process**: Vite for frontend bundling, esbuild for backend compilation
- **Type Safety**: Shared TypeScript types and Zod schemas across frontend and backend
- **Development Tools**: Hot reload, error overlay, and runtime error handling

# External Dependencies

## Database Services
- **PostgreSQL**: Primary database using Neon Database serverless PostgreSQL
- **Drizzle Kit**: Database migrations and schema management

## Authentication & Security
- **JWT**: JSON Web Tokens for stateless authentication
- **bcrypt**: Password hashing and verification

## UI & Styling
- **Radix UI**: Accessible component primitives for complex UI components
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Lucide React**: Icon library for consistent iconography

## Development & Build Tools
- **Vite**: Frontend build tool and development server
- **esbuild**: Fast JavaScript bundler for backend compilation
- **TypeScript**: Type safety across the entire application

## Third-party Services
- **Neon Database**: Serverless PostgreSQL database hosting
- **Google Fonts**: Typography (DM Sans, Fira Code, Geist Mono, Architects Daughter)
- **Unsplash**: Placeholder images for user avatars and UI components

## State Management & Data Fetching
- **TanStack Query**: Server state management, caching, and synchronization
- **React Hook Form**: Form state management and validation
- **Zod**: Runtime type validation and schema definition