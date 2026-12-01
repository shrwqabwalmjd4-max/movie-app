import { Link } from 'react-router'
import { useMovieStore } from '../store/useMovieStore'

export default function FavoritesPage() {
  const { movies, favorites, toggleFavorite } = useMovieStore()
  const savedMovies = movies.filter((movie) => favorites.includes(movie.id))

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-[var(--accent-pop)] sm:text-3xl">
          My Watchlist ({savedMovies.length})
        </h1>
        <Link
          to="/"
          className="rounded-2xl bg-[var(--accent-main)] px-4 py-2 text-sm font-bold text-white"
        >
          Browse More
        </Link>
      </div>

      {savedMovies.length === 0 ? (
        <div className="rounded-3xl border-2 border-[var(--accent-warm)] bg-[var(--surface-card)] p-8 text-center">
          <p className="text-base font-semibold text-black">
            No movies in your watchlist yet.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {savedMovies.map((movie) => (
            <div
              key={movie.id}
              className="overflow-hidden rounded-3xl border-2 border-[var(--accent-warm)] bg-[var(--surface-card)]"
            >
              <img
                src={movie.poster}
                alt={movie.title}
                className="h-48 w-full object-cover"
              />
              <div className="p-4">
                <h2 className="text-lg font-bold text-black">{movie.title}</h2>
                <p className="mt-1 text-xs text-black/75">{movie.description}</p>
                <div className="mt-4 flex items-center justify-between">
                  <Link
                    to={`/movie/${movie.id}`}
                    className="text-xs font-bold text-[var(--accent-main)] underline"
                  >
                    Open Details
                  </Link>
                  <button
                    onClick={() => toggleFavorite(movie.id)}
                    className="rounded-xl bg-[var(--accent-pop)] px-3 py-1.5 text-xs font-bold text-white"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}