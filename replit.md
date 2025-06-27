# No Idea Pizza - Full Stack Web Application

## Overview

This is a full-stack web application for "No Idea Pizza" (노아이디어피자), a Korean pizza brand. The application serves as a marketing website with consultation request functionality. It features a modern React frontend with a Node.js/Express backend, using PostgreSQL for data persistence.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and optimized builds
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query for server state management
- **UI Framework**: Shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens
- **Form Handling**: React Hook Form with Zod validation
- **Animations**: Framer Motion for smooth transitions

### Backend Architecture
- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js for REST API
- **Database ORM**: Drizzle ORM with PostgreSQL
- **Validation**: Zod schemas shared between frontend and backend
- **Session Management**: Ready for PostgreSQL-based sessions (connect-pg-simple)

### Database Design
- **Primary Database**: PostgreSQL (configured via Neon serverless)
- **Tables**:
  - `users`: User authentication (id, username, password)
  - `consultations`: Consultation requests (id, name, phone, interest, message, createdAt)
- **Schema Location**: `shared/schema.ts` for type-safe database operations

## Key Components

### Frontend Components
- **Navigation**: Sticky navigation with smooth scrolling
- **Hero Section**: Brand introduction with animated elements
- **Review Section**: Customer testimonials and social proof
- **Menu Section**: Pizza and beverage showcase
- **About Section**: Brand values and features
- **Franchise Section**: Business opportunity information
- **Contact Section**: Consultation request form
- **Footer**: Site-wide navigation and brand information

### Backend API Endpoints
- `POST /api/consultations`: Create new consultation requests
- `GET /api/consultations`: Retrieve all consultations (admin functionality)

### Shared Schema
- Type-safe data models using Drizzle ORM
- Zod validation schemas for API request/response validation
- TypeScript types exported for frontend consumption

## Data Flow

1. **User Interaction**: Users interact with the React frontend
2. **Form Submission**: Consultation forms are validated client-side using Zod
3. **API Request**: TanStack Query handles API calls to Express backend
4. **Server Validation**: Backend re-validates data using shared Zod schemas
5. **Database Operations**: Drizzle ORM handles PostgreSQL interactions
6. **Response Handling**: Success/error states managed by React Query
7. **UI Updates**: Toast notifications and form state updates

## External Dependencies

### Database
- **Neon Serverless PostgreSQL**: Cloud-hosted PostgreSQL database
- **Connection**: Via `@neondatabase/serverless` driver

### UI Libraries
- **Radix UI**: Unstyled, accessible UI primitives
- **Shadcn/ui**: Pre-built component library
- **Tailwind CSS**: Utility-first CSS framework
- **Framer Motion**: Animation library

### Development Tools
- **TypeScript**: Type safety across the stack
- **Vite**: Fast development server and build tool
- **Drizzle Kit**: Database migrations and schema management
- **ESBuild**: Fast JavaScript bundler for production

## Deployment Strategy

### Development Environment
- **Runtime**: Node.js 20
- **Database**: PostgreSQL 16
- **Development Server**: Vite dev server with HMR
- **Port Configuration**: Frontend serves on port 5000

### Production Build
1. **Frontend Build**: Vite builds React app to `dist/public`
2. **Backend Build**: ESBuild bundles server code to `dist/index.js`
3. **Database**: Drizzle migrations applied via `npm run db:push`
4. **Deployment**: Configured for Replit autoscale deployment

### Environment Variables
- `DATABASE_URL`: PostgreSQL connection string (required)
- `NODE_ENV`: Environment mode (development/production)

## User Preferences

Preferred communication style: Simple, everyday language.

## Recent Changes

✓ Integrated SendGrid email service for consultation requests
✓ Created email notification system to send leads to noideacompany2024@gmail.com
✓ Updated contact form success message to "문의가 정상적으로 접수되었습니다"
✓ Added comprehensive consultation email templates with customer details
✓ Implemented console logging for consultation requests during email setup
✓ Completed SendGrid Single Sender Verification for noideacompany2024@gmail.com
✓ Successfully configured email notifications to send consultation requests to target email
✓ Email functionality now fully operational with verified sender identity
✓ Added Korean legal compliance - privacy policy consent checkboxes
✓ Implemented required personal information collection agreement modal
✓ Added optional marketing consent checkbox for GDPR compliance
✓ Updated contact form validation to require privacy consent
✓ Implemented comprehensive SEO optimization for "노아이디어" and "노아이디어피자" searches
✓ Added structured data (JSON-LD) for restaurant schema markup
✓ Enhanced mobile responsiveness across all components
✓ Optimized typography and spacing for mobile devices
✓ Added proper meta tags, Open Graph, and Twitter Card support
✓ Enhanced premium background design with sophisticated gradients
✓ Added glass morphism effects to all components
✓ Implemented subtle animation and shimmer effects
✓ Cleaned up hero section by removing buttons and drink image
✓ Added interactive image slider with 5 images in hero section
✓ Implemented auto-slide, manual navigation, and smooth animations
✓ Created dedicated video section with YouTube embed after hero
✓ Applied responsive design and smooth animations to video section
✓ Enhanced review section with authentic customer order history image
✓ Removed placeholder text and improved credibility with real data
✓ Optimized hero image slider with larger size and reduced motion
✓ Updated with high-quality pizza images and brand assets
✓ Enhanced hero background with subtle brand character overlay
✓ Optimized background opacity for better text readability
✓ Added YouTube Shorts section with 2 vertical videos
✓ Implemented responsive design for mobile and desktop viewing
✓ Completely redesigned menu section to showcase brand slogan "I want Simple Life!" and brand story instead of product images
✓ Created premium brand story background with sophisticated gradients and glass morphism effects
✓ Added separate actual menu section with comprehensive pizza menu including prices and descriptions
✓ Updated navigation to reflect new section structure (Brand Story + Menu)
✓ Removed auto-slide functionality from hero image slider - now manual click only
✓ Optimized hero image slider dimensions for better proportions and layout balance
✓ Completely redesigned menu section with authentic menu images for hip, modern look
✓ Implemented image-based menu layout with header, main menu, and signature pizza sections
✓ Added menu section title with consistent styling matching other sections
✓ Enhanced review section with additional authentic evidence images (pizza showcase and app screenshots)
✓ Added credibility reinforcement with real production footage and SNS reviews
✓ Added "후기가 넘쳐나는 그 브랜드" section with 3 customer review images
✓ Created comprehensive review showcase demonstrating overwhelming customer satisfaction
✓ Added Polish Dough information section highlighting premium product differentiation
✓ Integrated detailed Polish Dough benefits with visual storytelling and technical explanations
✓ Optimized Polish Dough section layout with image positioned right and check marks for features
✓ Replaced hero section image slider with YouTube Shorts video embed
✓ Streamlined hero section design by removing image carousel complexity
✓ Redesigned hero section with full-screen video background and floating text overlay
✓ Enhanced cinematic experience with autoplay video and smooth text animations
✓ Separated hero section into pure video and dedicated brand intro section
✓ Created standalone brand introduction section with main messaging and CTA
✓ Enhanced brand intro section with sophisticated gradient background design
✓ Added modal functionality for full menu viewing in actual menu section
✓ Implemented interactive menu images with click-to-expand feature
✓ Converted order section to store locations guide with 4 store locations and Naver Map integration
✓ Added authentic store photos for each location (111-이수본점, 222-안녕인사동점, 333-목동직영점, 444-노원점)
✓ Changed all Naver Map buttons to authentic Naver brand green color for better brand recognition
✓ Added authentic "I have No Idea" logo to brand intro section with proper sizing and animation
✓ Enlarged logo to 2x size for better brand prominence and visual impact
✓ Added colorful borders to all 4 store location cards with brand colors and hover effects
✓ Enhanced hero section video background with autoplay, mute, and seamless looping for natural background effect
✓ Updated store location cards with distinct colored borders (blue, orange, purple, red) and matching shadow effects for better visual differentiation
✓ Reduced spacing between logo and main heading in brand intro section for better visual flow
✓ Optimized video section padding and margins to better fit content proportions
✓ Reduced excessive padding and margins in brand intro section for better content density
✓ Optimized text sizes for mobile responsiveness and enhanced brand intro background with premium blue-yellow gradient
✓ Minimized spacing around logo image for tighter visual integration
✓ Added comprehensive 11-slide customer review carousel with manual navigation and smooth animations
✓ Implemented interactive review slider with authentic customer feedback screenshots and titles
✓ Updated video section title to align with brand "No Idea" concept messaging
✓ Updated customer order period from "2023.03 ~ 현재" to "2023년 4월부터 2025년 6월 현재" for clarity
✓ Transformed evidence section into "노아이디어 피자 이야기" brand story section with authentic narrative
✓ Enhanced review section background with premium brand color palette (#1446A0 blue, #FFE867 yellow, #F9F9F9 cream)
✓ Added sophisticated gradient backgrounds, decorative elements, and glass morphism effects using brand colors
✓ Completely redesigned brand story section with authentic narrative about No Idea Pizza's origin in Isu-dong
✓ Enhanced storytelling with visual emphasis, gradient highlights, and authentic brand journey from small alley to waiting list restaurant
✓ Refined opening text to "처음엔 간판 이름조차 생각하지 않았습니다" for more natural storytelling flow
✓ Updated core message to focus on "도우와 토핑, 그리고 우리만의 메뉴에 집중했습니다" for clearer brand positioning
✓ Enhanced core message with premium visual design including gradients, animations, and interactive elements for maximum impact
✓ Removed icon badges and reduced yellow gradient intensity for improved text readability
✓ Updated brand story section with authentic Isu main store photos showing actual customer waiting lines and store interior
✓ Added proper attribution to "똑쨍과 뽈뽈의 빠빠빠 블로그" for store interior photo source
✓ Removed decorative badge buttons from brand story images for cleaner, minimalist design
✓ Enhanced Polish Dough section with "초격차" positioning and fruit sourdough starter technology emphasis
✓ Strengthened competitive differentiation messaging with "따라할 수 없는" (impossible to imitate) theme
✓ Added layered background imagery showing fruit-to-dough process with artisanal craftsmanship visuals
✓ Implemented crown icon and authentic visual storytelling to reinforce premium exclusivity positioning
✓ Created auto-sliding image carousel showcasing complete dough process from fruit ingredients to artisan craftsmanship
✓ Enhanced visual storytelling with smooth 4-second auto-transitions and interactive navigation controls
✓ Removed trustworthiness emphasis section ("모든 증거는 실제입니다") for simplified section layout
✓ Removed bottom emphasis section from Polish dough component for cleaner design
✓ Removed three-card feature grid from menu section to focus on core messaging
✓ Added impactful gradient text message "도우는 다르니까, 토핑은 더 특별하고, 가게는 더 힙해진다." with animated accent bars
✓ Enhanced crown badge title with larger text size and centered positioning in Polish dough section
✓ Added CatchTable reservation button "캐치테이블 메뉴보러가기" above menu section with gradient design and external link integration
✓ Added impactful brand message "그때 떠오르는 피자 브랜드. 노아이디어피자." with gradient background and glow effects
✓ Optimized text box padding to fit content precisely without excessive margins (px-6 py-4)
✓ Simplified brand message section by removing all background styling, keeping only clean text
✓ Updated impact message text from "도우는 다르니까" to "도우가 다르니까" for better Korean grammar flow
✓ Diagnosed and fixed contact form submission errors by separating database and validation schemas
✓ Enhanced error handling and logging for better debugging capability
✓ Confirmed email notification system working correctly with SendGrid integration
- June 21, 2025: Background redesign, image slider, video section enhancement, review optimization, image improvements, brand background integration, menu-to-brand-story conversion, menu addition, slider manual control, dimension optimization, authentic menu image integration, consistent title styling, review evidence expansion, overwhelming review showcase, and Polish Dough premium positioning completed
- Removed "후기가 넘쳐나는 그 브랜드" section including heading, description, and three review image cards with animations
- Removed trustworthiness emphasis section to streamline review section design

## Changelog

Changelog:
- June 20, 2025. Initial setup
- June 21, 2025. Premium background upgrade with glass effects