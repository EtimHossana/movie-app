import { Star, Clock, Calendar } from 'lucide-react';
import type { Movie } from '../lib/database.types';

interface MovieCardProps {
  movie: Movie;
}

export function MovieCard({ movie }: MovieCardProps) {
  return (
    <div className="group relative bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
      <div className="relative h-96 overflow-hidden bg-gradient-to-br from-slate-800 to-slate-900">
        {movie.poster_url ? (
          <img
            src={movie.poster_url}
            alt={movie.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-slate-600 text-6xl">🎬</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {movie.rating && (
          <div className="absolute top-4 right-4 bg-yellow-500 text-slate-900 px-3 py-1.5 rounded-full font-bold text-sm flex items-center gap-1.5 shadow-lg">
            <Star className="w-4 h-4 fill-current" />
            {movie.rating.toFixed(1)}
          </div>
        )}
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-slate-900 mb-2 line-clamp-1 group-hover:text-blue-600 transition-colors">
          {movie.title}
        </h3>

        {movie.description && (
          <p className="text-slate-600 text-sm mb-4 line-clamp-2 leading-relaxed">
            {movie.description}
          </p>
        )}

        <div className="flex flex-wrap gap-3 mb-4">
          {movie.release_year && (
            <div className="flex items-center gap-1.5 text-slate-700 text-sm">
              <Calendar className="w-4 h-4 text-slate-500" />
              <span>{movie.release_year}</span>
            </div>
          )}
          {movie.duration_minutes && (
            <div className="flex items-center gap-1.5 text-slate-700 text-sm">
              <Clock className="w-4 h-4 text-slate-500" />
              <span>{movie.duration_minutes} min</span>
            </div>
          )}
        </div>

        {movie.genre && (
          <div className="mb-3">
            <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold">
              {movie.genre}
            </span>
          </div>
        )}

        {movie.director && (
          <div className="text-sm text-slate-600 border-t pt-3 mt-3">
            <span className="font-medium text-slate-900">Director:</span> {movie.director}
          </div>
        )}
      </div>
    </div>
  );
}
