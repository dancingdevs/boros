# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Boros Group is a dual-product React application combining:
- **Radio Boros**: An independent digital radio streaming platform
- **Boros Vision**: An AI-powered design lab and e-commerce store

The application features a split-screen hero section showcasing both services, with a radio player, AI design generation, and shopping cart functionality.

## Development Commands

### Essential Commands
- `npm install` - Install dependencies
- `npm run dev` - Start development server (runs on port 3000, host 0.0.0.0)
- `npm run build` - Build for production
- `npm run preview` - Preview production build

### Environment Setup
- Requires `GEMINI_API_KEY` environment variable set in `.env.local`
- Vite config passes the API key to the frontend via `process.env.GEMINI_API_KEY`

## Architecture

### Tech Stack
- **Framework**: React 19.2.0 with TypeScript
- **Build Tool**: Vite 6.2.0
- **AI Integration**: Google Generative AI (@google/genai)
- **Styling**: Tailwind CSS (utility classes)

### Project Structure
```
/
├── index.tsx           # React app entry point
├── App.tsx             # Main application component with state management
├── types.ts            # TypeScript interfaces for Product, RadioState, GeneratedDesign
├── components/         # React components
├── index.html          # HTML template
├── vite.config.ts      # Vite configuration with API key handling
└── package.json        # Dependencies and scripts
```

### Key Components
- **App.tsx**: Main application with split hero section, manages global state (cart, toasts, modals)
- **Navigation**: Top navigation with cart count and login trigger
- **RadioPlayer**: Persistent radio player with schedule integration
- **VisionLabs**: AI design generation component using Google Generative AI
- **CartSidebar**: Shopping cart with add/remove functionality
- **ToastSystem**: Global notification system

### State Management
- Uses React hooks (useState) for local state management
- Global state managed in App.tsx and passed down as props
- Cart items extend Product type with cartId and customImage properties

### API Integration
- Google Generative AI for image generation in Vision Labs
- API key injected via Vite config environment variables
- Error handling for API failures with user-friendly toast notifications

### Styling System
- Tailwind CSS with custom Boros brand colors:
  - `boros-orange`: #FF6B35
  - `boros-teal`: #00C4CC
  - `boros-dark`: #0A0A0F
- Responsive design with mobile-first approach
- Custom animations and transitions

## Development Notes

### Component Architecture
- Components are self-contained with clear prop interfaces
- Heavy use of conditional rendering for UI states
- Consistent use of TypeScript for type safety

### Data Flow
- Mock product data defined in App.tsx
- Cart operations handled through callback functions
- Toast system for user feedback on all actions

### Build Configuration
- Vite configured for React with TypeScript support
- Path alias `@` points to project root
- Development server configured for network access