# CineVault - Movie Discovery Application

A modern, responsive movie discovery application built with React, TypeScript, and Tailwind CSS. Browse, search, and filter through a curated collection of films with an elegant and intuitive interface.

## Features

- **Beautiful Movie Cards**: Each film is displayed with poster images, ratings, genres, directors, and detailed information
- **Real-time Search**: Instantly search movies by title, description, or director
- **Genre Filtering**: Filter movies by genre with an intuitive button interface
- **Responsive Design**: Fully responsive layout that works seamlessly on mobile, tablet, and desktop
- **Modern UI/UX**: Clean, sophisticated design with smooth animations and hover effects
- **Local Mock Data**: Runs entirely locally with pre-populated movie data
- **Type-Safe**: Full TypeScript implementation for robust code quality

## Tech Stack

- **Frontend Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS for utility-first styling
- **Data**: Local mock data (no backend required)
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Code Quality**: ESLint with TypeScript support

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd cinevault
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Data Structure

The application uses local mock data with the following movie structure:

### Movie Interface
- `id` (string) - Unique identifier
- `title` (string) - Movie title
- `description` (string | null) - Plot summary
- `release_year` (number | null) - Release year
- `genre` (string | null) - Primary genre
- `rating` (number | null) - Rating (0-10 scale)
- `duration_minutes` (number | null) - Runtime
- `director` (string | null) - Director name
- `poster_url` (string | null) - Poster image URL
- `backdrop_url` (string | null) - Backdrop image URL

### Pre-loaded Movies
The app comes with 16 pre-loaded movies including classics like:
- The Shawshank Redemption
- Inception
- The Dark Knight
- Pulp Fiction
- And many more...

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run typecheck` - Run TypeScript type checking

## Project Structure

```
cinevault/
├── src/
│   ├── components/          # React components
│   │   ├── MovieCard.tsx    # Individual movie card component
│   │   ├── SearchBar.tsx    # Search input component
│   │   └── FilterBar.tsx    # Genre filter component
│   ├── data/                # Mock data
│   │   └── mockMovies.ts    # Movie data
│   ├── hooks/               # Custom React hooks
│   │   └── useMovies.ts     # Hook for loading movies
│   ├── lib/                 # Utilities and configurations
│   │   └── database.types.ts # TypeScript types
│   ├── App.tsx              # Main application component
│   ├── main.tsx             # Application entry point
│   └── index.css            # Global styles
├── public/                  # Static assets
└── package.json             # Project dependencies
```

## Features in Detail

### Search Functionality
The search feature allows users to find movies by:
- Movie title (case-insensitive)
- Description content
- Director name

### Genre Filtering
Users can filter movies by genre:
- Dynamically generated genre list based on available movies
- "All" option to show all movies
- Active filter state with visual feedback

### Movie Cards
Each movie card displays:
- High-quality poster image with hover effects
- Movie title with color transition on hover
- Rating badge with star icon
- Release year and duration
- Genre tag
- Director information
- Plot description (truncated to 2 lines)

### Responsive Grid
- 1 column on mobile
- 2 columns on small tablets
- 3 columns on tablets
- 4 columns on desktop

## Customization

### Adding Movies
To add more movies, edit `src/data/mockMovies.ts` and add new movie objects to the array.

Example:
```typescript
{
  id: '17',
  title: 'Your Movie Title',
  description: 'Movie description here',
  release_year: 2024,
  genre: 'Action',
  rating: 8.5,
  duration_minutes: 120,
  director: 'Director Name',
  poster_url: 'https://images.pexels.com/...',
  backdrop_url: 'https://images.pexels.com/...'
}
```

### Styling
The application uses Tailwind CSS. Customize colors, spacing, and other design tokens in `tailwind.config.js`.

### API Integration
To integrate with external movie APIs (like TMDB), modify the `useMovies` hook in `src/hooks/useMovies.ts` to fetch from your preferred source.

## Performance Optimizations

- Memoized search and filter operations
- Optimized re-renders with React hooks
- Client-side filtering for instant results
- Lazy loading ready (can be extended)
- Efficient Tailwind CSS purging in production

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

Contributions are welcome! Please follow these steps:
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## License

This project is open source and available under the MIT License.

## Acknowledgments

- Movie posters from Pexels
- Icons from Lucide React
