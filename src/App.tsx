import { useState, useMemo } from 'react';
import { Film, Loader2, AlertCircle } from 'lucide-react';
import { MovieCard } from './components/MovieCard';
import { SearchBar } from './components/SearchBar';
import { FilterBar } from './components/FilterBar';
import { useMovies } from './hooks/useMovies';

function App() {
  const { movies, loading, error } = useMovies();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('all');

  const genres = useMemo(() => {
    const uniqueGenres = new Set(
      movies
        .map((movie) => movie.genre)
        .filter((genre): genre is string => genre !== null)
    );
    return Array.from(uniqueGenres).sort();
  }, [movies]);

  const filteredMovies = useMemo(() => {
    return movies.filter((movie) => {
      const matchesSearch =
        searchQuery === '' ||
        movie.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        movie.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        movie.director?.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesGenre =
        selectedGenre === 'all' || movie.genre === selectedGenre;

      return matchesSearch && matchesGenre;
    });
  }, [movies, searchQuery, selectedGenre]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <header className="bg-white shadow-sm sticky top-0 z-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-3 rounded-2xl shadow-lg">
              <Film className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">CineVault</h1>
              <p className="text-sm text-slate-600">Discover your next favorite film</p>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <SearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="Search by title, description, or director..."
            />
            {genres.length > 0 && (
              <FilterBar
                genres={genres}
                selectedGenre={selectedGenre}
                onGenreChange={setSelectedGenre}
              />
            )}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {loading && (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="w-12 h-12 text-blue-600 animate-spin mb-4" />
            <p className="text-slate-600 text-lg">Loading movies...</p>
          </div>
        )}

        {error && (
          <div className="bg-red-50 border-2 border-red-200 rounded-xl p-6 flex items-start gap-4">
            <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="text-red-900 font-semibold mb-1">Error loading movies</h3>
              <p className="text-red-700">{error}</p>
            </div>
          </div>
        )}

        {!loading && !error && filteredMovies.length === 0 && (
          <div className="text-center py-20">
            <div className="bg-white rounded-2xl shadow-sm p-12 max-w-md mx-auto">
              <Film className="w-16 h-16 text-slate-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-slate-900 mb-2">
                No movies found
              </h3>
              <p className="text-slate-600">
                {searchQuery || selectedGenre !== 'all'
                  ? 'Try adjusting your search or filters'
                  : 'Add some movies to get started'}
              </p>
            </div>
          </div>
        )}

        {!loading && !error && filteredMovies.length > 0 && (
          <>
            <div className="mb-6">
              <p className="text-slate-600">
                Showing <span className="font-semibold text-slate-900">{filteredMovies.length}</span>{' '}
                {filteredMovies.length === 1 ? 'movie' : 'movies'}
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredMovies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          </>
        )}
      </main>

      <footer className="bg-white border-t border-slate-200 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <p className="text-center text-slate-600">
            Built with React, TypeScript, and Tailwind CSS
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
