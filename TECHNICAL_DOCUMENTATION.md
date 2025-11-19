# CineVault - Technical Documentation

## Table of Contents
1. [Architecture Overview](#architecture-overview)
2. [Technology Stack](#technology-stack)
3. [Database Design](#database-design)
4. [Component Architecture](#component-architecture)
5. [State Management](#state-management)
6. [API Integration](#api-integration)
7. [Security](#security)
8. [Performance Considerations](#performance-considerations)
9. [Development Workflow](#development-workflow)
10. [Deployment](#deployment)

## Architecture Overview

CineVault follows a modern client-side architecture with the following layers:

```
┌─────────────────────────────────────────┐
│         Presentation Layer              │
│  (React Components + Tailwind CSS)      │
└─────────────────┬───────────────────────┘
                  │
┌─────────────────▼───────────────────────┐
│         Business Logic Layer            │
│     (Custom Hooks + State Management)   │
└─────────────────┬───────────────────────┘
                  │
┌─────────────────▼───────────────────────┐
│         Data Layer                      │
│         (Mock Data + Types)             │
└─────────────────────────────────────────┘
```

## Technology Stack

### Core Technologies
- **React 18.3.1**: UI library with concurrent features
- **TypeScript 5.5.3**: Type safety and developer experience
- **Vite 5.4.2**: Fast build tool and dev server
- **Tailwind CSS 3.4.1**: Utility-first CSS framework

### Data Management
- **Local Mock Data**: Pre-populated movie data stored in TypeScript files
- No backend or database required
- Client-side filtering and search

### Supporting Libraries
- **Lucide React 0.344.0**: Icon library
- **ESLint 9.9.1**: Code linting and quality
- **PostCSS 8.4.35**: CSS processing
- **Autoprefixer 10.4.18**: CSS vendor prefixing

## Data Design

### Movie Interface

```typescript
export interface Movie {
  id: string;
  title: string;
  description: string | null;
  release_year: number | null;
  genre: string | null;
  rating: number | null;
  duration_minutes: number | null;
  director: string | null;
  poster_url: string | null;
  backdrop_url: string | null;
}
```

### Mock Data Structure
- All movie data is stored in `src/data/mockMovies.ts`
- Array of Movie objects with pre-populated values
- 16 movies included by default
- Easy to extend by adding new objects to the array

## Component Architecture

### Component Hierarchy
```
App (Container)
├── Header
│   ├── Logo & Title
│   ├── SearchBar (Controlled Component)
│   └── FilterBar (Controlled Component)
├── Main Content
│   ├── Loading State
│   ├── Error State
│   ├── Empty State
│   └── Movie Grid
│       └── MovieCard[] (Presentational)
└── Footer
```

### Component Descriptions

#### App.tsx
- **Type**: Smart/Container Component
- **Responsibilities**:
  - Fetches movie data via `useMovies` hook
  - Manages search and filter state
  - Computes filtered movie list
  - Orchestrates layout and child components
- **State**:
  - `searchQuery`: string
  - `selectedGenre`: string
- **Derived State**:
  - `genres`: Unique list of genres from movies
  - `filteredMovies`: Movies matching search and filter criteria

#### MovieCard.tsx
- **Type**: Presentational Component
- **Props**: `{ movie: Movie }`
- **Responsibilities**:
  - Displays movie information
  - Handles hover effects
  - Renders poster image or fallback
- **Features**:
  - Responsive image loading
  - Gradient overlays on hover
  - Rating badge
  - Truncated text with line-clamp

#### SearchBar.tsx
- **Type**: Controlled Component
- **Props**: `{ value: string, onChange: (value: string) => void, placeholder?: string }`
- **Responsibilities**:
  - Renders search input with icon
  - Emits value changes to parent

#### FilterBar.tsx
- **Type**: Controlled Component
- **Props**: `{ genres: string[], selectedGenre: string, onGenreChange: (genre: string) => void }`
- **Responsibilities**:
  - Renders genre filter buttons
  - Highlights active filter
  - Emits filter changes to parent

## State Management

### Local State Strategy
The application uses React's built-in state management:
- `useState` for local component state
- `useEffect` for side effects (data fetching)
- `useMemo` for derived state and performance optimization

### Custom Hooks

#### useMovies.ts
```typescript
interface UseMoviesReturn {
  movies: Movie[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}
```

**Responsibilities**:
- Loads movies from mock data on mount
- Manages loading and error states
- Provides refetch capability
- Orders movies by release_year (descending)

**Data Flow**:
1. Component mounts
2. `useEffect` triggers `fetchMovies()`
3. `setLoading(true)`
4. Simulated delay (500ms) for realistic loading state
5. Mock data is sorted by release year
6. On success: `setMovies(sortedData)`, `setLoading(false)`
7. On error: `setError(message)`, `setLoading(false)`

### Memoization Strategy

```typescript
// Expensive genre extraction - memoized
const genres = useMemo(() => {
  const uniqueGenres = new Set(
    movies.map((movie) => movie.genre).filter((genre): genre is string => genre !== null)
  );
  return Array.from(uniqueGenres).sort();
}, [movies]);

// Expensive filtering - memoized
const filteredMovies = useMemo(() => {
  return movies.filter((movie) => {
    const matchesSearch = /* search logic */;
    const matchesGenre = /* filter logic */;
    return matchesSearch && matchesGenre;
  });
}, [movies, searchQuery, selectedGenre]);
```

## Data Management

### Mock Data Configuration

```typescript
// src/data/mockMovies.ts
import type { Movie } from '../lib/database.types';

export const mockMovies: Movie[] = [
  {
    id: '1',
    title: 'Movie Title',
    description: 'Description here',
    release_year: 2024,
    genre: 'Action',
    rating: 8.5,
    duration_minutes: 120,
    director: 'Director Name',
    poster_url: 'https://...',
    backdrop_url: 'https://...'
  },
  // ... more movies
];
```

### Data Loading Pattern

#### Load All Movies
```typescript
// In useMovies hook
const sortedMovies = [...mockMovies].sort((a, b) => {
  const yearA = a.release_year || 0;
  const yearB = b.release_year || 0;
  return yearB - yearA;
});
setMovies(sortedMovies);
```

#### Client-side Filtering
All filtering happens in the browser:
- Search: Case-insensitive string matching across multiple fields
- Genre Filter: Exact match on genre property
- Combined: Both filters work together with AND logic

### Future API Integration
To integrate with external APIs:
1. Modify `src/hooks/useMovies.ts`
2. Replace mock data import with API fetch call
3. Handle async loading and error states
4. Map API response to Movie interface

## Security

### Type Safety
TypeScript provides compile-time security:
- All data operations are type-checked
- Props are validated
- Null/undefined checks enforced
- No runtime type errors

### Client-side Validation
- Input sanitization for search queries
- Safe rendering of user-facing content
- No XSS vulnerabilities from data display

## Performance Considerations

### React Optimizations
1. **Memoization**: `useMemo` for expensive computations
2. **Component Splitting**: Logical separation of concerns
3. **Key Props**: Stable keys for list rendering

### CSS Optimizations
1. **Tailwind Purging**: Unused CSS removed in production
2. **Critical CSS**: Inline critical styles
3. **Hardware Acceleration**: Transform and opacity for animations

### Data Optimizations
1. **Single Data Load**: All movies loaded once on mount
2. **Client-side Operations**: All filtering happens in browser
3. **No Network Requests**: Instant search and filter responses

### Image Optimization
- External image hosting (Pexels)
- Lazy loading ready (can add `loading="lazy"`)
- Fallback for missing images

### Bundle Optimization
- Tree-shaking with Vite
- Code splitting ready
- Minimized production builds

## Development Workflow

### Setup Development Environment
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run type checking
npm run typecheck

# Run linter
npm run lint
```

### Code Quality Tools

#### ESLint Configuration
- React hooks rules
- React refresh rules
- TypeScript ESLint rules
- Global variables configured

#### TypeScript Configuration
- Strict mode enabled
- Path aliases supported
- JSX support configured
- Separate configs for app and node code

### Git Workflow
1. Create feature branch from main
2. Implement feature with commits
3. Run `npm run typecheck` and `npm run lint`
4. Run `npm run build` to verify
5. Create pull request

## Deployment

### Build for Production
```bash
npm run build
```

Output: `dist/` directory with optimized static files

### Environment Variables
No environment variables required for production deployment.

### Hosting Options

#### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

#### Netlify
```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod
```

#### Static Hosting
Upload `dist/` folder to any static hosting service:
- AWS S3 + CloudFront
- Google Cloud Storage
- Azure Static Web Apps
- GitHub Pages

### Static Deployment
The application is a static site with no backend:
1. Build generates static HTML, CSS, and JS files
2. No server-side rendering or API required
3. Can be hosted on any static hosting service
4. No database or environment setup needed

## Future Enhancements

### Technical Improvements
1. **Backend Integration**: Connect to real API (TMDB, OMDB)
2. **Infinite Scroll**: Implement pagination with virtualization
3. **Advanced Search**: Full-text search capabilities
4. **Caching**: Implement React Query or SWR
5. **Image CDN**: Integrate Cloudinary or similar
6. **PWA**: Add service worker for offline support
7. **Analytics**: Integrate tracking for user behavior

### Feature Additions
1. **User Authentication**: Allow users to create accounts
2. **Favorites**: Save favorite movies (localStorage or backend)
3. **Reviews**: User-generated reviews and ratings
4. **Advanced Filters**: Multiple genres, year ranges, rating filters
5. **Movie Details Page**: Dedicated page with full information
6. **Cast & Crew**: Additional movie metadata
7. **Watchlist**: Personal movie lists

## Troubleshooting

### Common Issues

**Issue**: Movies not loading
- Check browser console for JavaScript errors
- Verify mock data is properly imported
- Check that useMovies hook is being called correctly
- Ensure loading state completes

**Issue**: Images not displaying
- Check poster_url values in mock data
- Verify image URLs are accessible
- Check for CORS issues with external images
- Test with different image URLs

**Issue**: TypeScript errors
- Run `npm run typecheck`
- Ensure all types are properly imported
- Check for missing type definitions
- Verify Movie interface matches mock data structure

## Contributing

### Code Style
- Use functional components
- Prefer const over let
- Use arrow functions
- Follow existing naming conventions
- Add TypeScript types for all functions

### Component Guidelines
- Keep components small and focused
- Separate business logic into hooks
- Use TypeScript interfaces for props
- Add proper error boundaries
- Handle loading and error states

### Data Guidelines
- Keep mock data organized and well-structured
- Ensure all required fields are populated
- Use consistent data formats
- Validate image URLs before adding
- Document any special data requirements
