import { Filter } from 'lucide-react';

interface FilterBarProps {
  genres: string[];
  selectedGenre: string;
  onGenreChange: (genre: string) => void;
}

export function FilterBar({ genres, selectedGenre, onGenreChange }: FilterBarProps) {
  return (
    <div className="flex items-center gap-3 flex-wrap">
      <div className="flex items-center gap-2 text-slate-700 font-medium">
        <Filter className="w-5 h-5" />
        <span>Filter:</span>
      </div>
      <button
        onClick={() => onGenreChange('all')}
        className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
          selectedGenre === 'all'
            ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
            : 'bg-white text-slate-700 hover:bg-slate-50 border-2 border-slate-200'
        }`}
      >
        All
      </button>
      {genres.map((genre) => (
        <button
          key={genre}
          onClick={() => onGenreChange(genre)}
          className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
            selectedGenre === genre
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
              : 'bg-white text-slate-700 hover:bg-slate-50 border-2 border-slate-200'
          }`}
        >
          {genre}
        </button>
      ))}
    </div>
  );
}
