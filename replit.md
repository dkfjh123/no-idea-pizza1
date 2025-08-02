# No Idea Pizza - Full Stack Web Application

## Overview

This is a full-stack web application for "No Idea Pizza" (노아이디어피자), a Korean pizza brand. The application serves as a marketing website with consultation request and store location functionalities. It aims to showcase the brand's unique identity, premium ingredients like Polish Dough, and strong customer testimonials, ultimately driving consultation requests and foot traffic to physical stores.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript, built with Vite.
- **Routing**: Wouter for lightweight client-side routing.
- **State Management**: TanStack Query for server state.
- **UI/UX**: Shadcn/ui components (built on Radix UI) styled with Tailwind CSS, utilizing custom design tokens. Features include sophisticated gradients, glass morphism effects, subtle animations (Framer Motion), and responsive design for mobile optimization.
- **Form Handling**: React Hook Form with Zod validation.
- **Key Sections**:
    - **Hero**: Full-screen video background with floating text overlay and brand logo.
    - **Brand Intro**: Standalone section with main messaging and CTA, featuring a premium blue-yellow gradient background.
    - **Video Section**: Dedicated section for YouTube embeds (main video and Shorts).
    - **Review Section**: Customer testimonials with authentic evidence, including a comprehensive 11-slide customer review carousel.
    - **Brand Story ("노아이디어 피자 이야기")**: Authentic narrative about the brand's origin, featuring Isu main store photos and emphasizing the journey from a small alley to a popular restaurant.
    - **Polish Dough Section**: Highlights premium product differentiation with "초격차" positioning and fruit sourdough starter technology, featuring an auto-sliding image carousel of the dough process.
    - **Menu**: Dedicated section with authentic menu images, prices, descriptions, and a CatchTable reservation button. Modal functionality for full menu viewing.
    - **Store Locations**: Guide with 4 store locations, Naver Map integration, authentic store photos, and distinct colored borders for visual differentiation.
    - **Contact**: Consultation request form with legal compliance checkboxes (privacy and marketing consent).
    - **Global**: Sticky navigation, footer, and site-wide responsive design.

### Backend Architecture
- **Runtime**: Node.js with TypeScript using Express.js for REST API.
- **Database ORM**: Drizzle ORM with PostgreSQL.
- **Validation**: Zod schemas shared between frontend and backend for type-safe data models and API validation.
- **Session Management**: Configured for PostgreSQL-based sessions.
- **API Endpoints**:
    - `POST /api/consultations`: Create new consultation requests.
    - `GET /api/consultations`: Retrieve all consultations (admin functionality).
- **Email Service**: SendGrid integration for sending consultation request notifications to `noideacompany2024@gmail.com`.

### System Design Choices
- **Data Flow**: Client-side validation (Zod) -> API request (TanStack Query) -> Server-side re-validation (Zod) -> Database operations (Drizzle ORM) -> Response handling with UI updates (toast notifications).
- **Shared Schema**: Type-safe data models and Zod validation schemas for consistent data handling across the stack.
- **SEO Optimization**: Comprehensive SEO for "노아이디어" and "노아이디어피자", including structured data (JSON-LD), meta tags, Open Graph, and Twitter Card support.
- **Korean Legal Compliance**: Implemented privacy policy consent and optional marketing consent.

## External Dependencies

### Database
- **PostgreSQL**: Cloud-hosted PostgreSQL database with Drizzle ORM integration for consultation data persistence.

### UI/UX & Design
- **Radix UI**: Unstyled, accessible UI primitives.
- **Shadcn/ui**: Pre-built component library.
- **Tailwind CSS**: Utility-first CSS framework.
- **Framer Motion**: Animation library.

### Development & Core Technologies
- **TypeScript**: Type safety across the stack.
- **Vite**: Fast development server and build tool.
- **Drizzle Kit**: Database migrations and schema management.
- **ESBuild**: Fast JavaScript bundler for production backend.

### Services & APIs
- **SendGrid**: Email service for notifications.
- **Naver Map**: Integrated for store location display.
- **YouTube Embeds**: For video content display.