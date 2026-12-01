import { Link, useParams } from 'react-router'
import { useMovieStore } from '../store/useMovieStore'

export default function MovieDetailsPage() {
  const { id } = useParams()
  const { movies, favorites, toggleFavorite } = useMovieStore()
  const movie = movies.find((item) => String(item.id) === id)

  if (!movie) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 text-center">
        <div className="rounded-3xl border-2 border-[var(--accent-warm)] bg-[var(--surface-card)] p-8">
          <h1 className="text-2xl font-bold text-[var(--accent-pop)]">Movie Not Found</h1>
          <Link
            to="/"
            className="mt-4 inline-block rounded-2xl bg-[var(--accent-main)] px-5 py-2.5 text-sm font-bold text-white"
          >
            Back Home
          </Link>
        </div>
      </div>
    )
  }

  const isFav = favorites.includes(movie.id)

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <div className="grid grid-cols-1 gap-6 rounded-3xl border-2 border-[var(--accent-warm)] bg-[var(--surface-card)] p-6 md:grid-cols-2">
        <img
          src={movie.poster}
          alt={movie.title}
          className="h-72 w-full rounded-2xl object-cover md:h-full"
        />
        <div className="flex flex-col justify-between">
          <div>
            <span className="inline-block rounded-full bg-[var(--accent-warm)] px-3 py-1 text-xs font-bold text-black">
              {movie.genre} • {movie.year}
            </span>
            <h1 className="mt-3 text-3xl font-extrabold text-[var(--accent-pop)]">
              {movie.title}
            </h1>
            <p className="mt-2 text-sm font-semibold text-[var(--accent-main)]">
              Rating: {movie.rating} / 10
            </p>
            <p className="mt-4 leading-relaxed text-sm text-black/85">
              {movie.description}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              onClick={() => toggleFavorite(movie.id)}
              className={`rounded-2xl px-5 py-2.5 text-sm font-bold transition ${
                isFav
                  ? 'bg-[var(--accent-pop)] text-white'
                  : 'bg-[var(--accent-warm)] text-black'
              }`}
            >
              {isFav ? 'Saved in Favorites' : 'Add to Favorites'}
            </button>
            <Link
              to="/"
              className="rounded-2xl border-2 border-[var(--accent-main)] px-5 py-2.5 text-sm font-bold text-black"
            >
              Back to Movies
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}