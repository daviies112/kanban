# Sales Kanban CRM System

## Overview

A professional sales pipeline management system built with a modern tech stack. The application provides a drag-and-drop Kanban board interface for managing sales leads through various stages of the sales process. Users can create, edit, and track leads as they progress through stages like initial contact, form completion, approval, and consultant assignment.

The system is designed with a clean, minimal interface inspired by Linear, focusing on professional efficiency and visual clarity. It features real-time lead value tracking, contact information management, and intuitive drag-and-drop interactions for moving leads between pipeline stages.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18+ with TypeScript for type-safe component development
- Vite as the build tool and development server
- Wouter for lightweight client-side routing
- Component-based architecture with functional components and hooks

**UI Component System**
- Shadcn/ui components library (New York style variant) for consistent, accessible UI primitives
- Radix UI as the foundation for accessible, unstyled component primitives
- Tailwind CSS for utility-first styling with custom design tokens
- Custom CSS variables for theming (light mode focused with neutral base color)
- Inter font family (400, 500, 600, 700 weights) for typography

**State Management & Data Fetching**
- TanStack Query (React Query) for server state management, caching, and data synchronization
- Custom query client configuration with infinite stale time and disabled auto-refetch
- Local component state using React hooks (useState, useEffect)
- No global state management library - state kept local or in server cache

**Drag-and-Drop System**
- @dnd-kit suite for Kanban functionality:
  - @dnd-kit/core for drag-and-drop primitives
  - @dnd-kit/sortable for sortable lists within columns
  - @dnd-kit/utilities for transformation helpers
- Pointer sensor for drag interactions
- Custom drag overlay for visual feedback during dragging

**Form Handling**
- React Hook Form for form state management and validation
- @hookform/resolvers for schema validation integration
- Zod schemas shared between frontend and backend for validation

**Design System**
- Reference-based approach drawing from Linear (primary), Pipedrive, Trello, and Notion
- Consistent spacing scale using Tailwind units (2, 3, 4, 6, 8)
- Typography hierarchy with Inter font (sizes from 12px to 20px)
- Fixed board header (h-16) with horizontal scrolling columns
- Minimum column width of 320px, maximum of 384px
- Card-based layout with hover states and elevation effects

### Backend Architecture

**Server Framework**
- Express.js for HTTP server and routing
- Custom middleware for JSON parsing with raw body preservation
- Request/response logging middleware for API monitoring
- TypeScript for type safety across the stack

**API Structure**
- RESTful API design with resource-based endpoints
- CRUD operations for leads (`/api/leads`)
- Standard HTTP methods (GET, POST, PATCH, DELETE)
- JSON request/response format
- Proper HTTP status codes (200, 201, 400, 404, 500)
- Zod validation on incoming requests

**Data Layer**
- Storage abstraction interface (`IStorage`) for pluggable data persistence
- In-memory storage implementation (`MemStorage`) for development/demo
- Sample data initialization for immediate functionality
- UUID-based lead identification

**Schema Design**
- Drizzle ORM schema definitions in `shared/schema.ts`
- PostgreSQL dialect configuration
- Shared types between frontend and backend:
  - `Lead`: Full lead object with id
  - `InsertLead`: Lead creation payload without id
- Lead properties: id, name, phone, email, value (decimal), contactDate, status

**Development Setup**
- Vite middleware mode integration for HMR during development
- Custom error handling and process exit on Vite errors
- Static file serving for production builds
- Custom logger with formatted timestamps

### Data Storage Solutions

**Database Configuration**
- Drizzle ORM with PostgreSQL dialect
- Schema location: `./shared/schema.ts`
- Migrations output: `./migrations` directory
- Connection via DATABASE_URL environment variable
- Decimal precision for monetary values (10 digits, 2 decimal places)

**Current Implementation**
- In-memory storage with sample data for demonstration
- Data persistence handled through Map data structure
- Pre-seeded with example leads across different pipeline stages

**Production-Ready Design**
- Schema designed for PostgreSQL compatibility via Neon serverless driver
- Drizzle Kit configured for schema push and migrations
- UUID generation using PostgreSQL's `gen_random_uuid()`
- Environment-based database configuration

### External Dependencies

**UI & Component Libraries**
- Radix UI: Complete suite of accessible, unstyled UI primitives (accordion, alert-dialog, avatar, checkbox, collapsible, context-menu, dialog, dropdown-menu, hover-card, label, menubar, navigation-menu, popover, progress, radio-group, scroll-area, select, separator, slider, switch, tabs, toast, toggle, tooltip)
- Shadcn/ui: Pre-configured component patterns built on Radix UI
- Class Variance Authority: Type-safe variant styling for components
- cmdk: Command menu component for keyboard-driven navigation
- Lucide React: Icon system for consistent iconography
- date-fns: Date formatting and manipulation utilities

**Drag-and-Drop**
- @dnd-kit/core: Core drag-and-drop functionality
- @dnd-kit/sortable: Sortable list behaviors
- @dnd-kit/utilities: Helper functions for transforms and positioning

**Database & Data Validation**
- Drizzle ORM: Type-safe SQL query builder and schema management
- Drizzle Zod: Integration between Drizzle schemas and Zod validation
- @neondatabase/serverless: PostgreSQL serverless driver for Neon
- Zod: Schema validation for runtime type checking

**Development Tools**
- Replit-specific plugins for development environment:
  - @replit/vite-plugin-runtime-error-modal: Runtime error overlay
  - @replit/vite-plugin-cartographer: Code navigation
  - @replit/vite-plugin-dev-banner: Development mode banner
- TypeScript compiler for type checking
- ESBuild for server-side bundling in production

**Styling**
- Tailwind CSS: Utility-first CSS framework
- PostCSS with Autoprefixer: CSS processing pipeline
- tailwind-merge & clsx: Utility for merging Tailwind classes
- Custom design tokens defined in tailwind.config.ts

**Type Safety**
- Shared TypeScript configuration across client, server, and shared modules
- Path aliases for clean imports (@/, @shared/, @assets/)
- Strict mode enabled for maximum type safety
- ESNext module resolution with bundler strategy