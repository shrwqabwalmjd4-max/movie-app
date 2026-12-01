import { Link } from 'react-router'
import { useMovieStore } from '../store/useMovieStore'

const genres = ['All', 'Drama', 'Sci-Fi', 'Comedy', 'Adventure']

export default function HomePage() {
  const {
    movies,
    searchQuery,
    selectedGenre,
    favorites,
    setSearchQuery,
    setSelectedGenre,
    toggleFavorite,
  } = useMovieStore()

  const filteredMovies = movies.filter((movie) => {
    const matchesGenre = selectedGenre === 'All' || movie.genre === selectedGenre
    const matchesQuery = movie.title.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesGenre && matchesQuery
  })

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-8 rounded-3xl border-2 border-[var(--accent-warm)] bg-[var(--surface-card)] p-6 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <span className="inline-block rounded-full bg-[var(--accent-warm)] px-3 py-1 text-xs font-bold text-black">
              Movie Showcase
            </span>
            <h1 className="mt-2 text-2xl font-extrabold text-[var(--accent-pop)] sm:text-4xl">
              Pick Your Next Watch
            </h1>
            <p className="mt-1 text-sm text-black/80">
              Browse colorful picks, filter by mood, and save favorites in one click.
            </p>
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search a movie..."
            className="w-full rounded-2xl border-2 border-[var(--accent-main)] bg-[var(--bg-page)] px-4 py-2.5 text-sm text-black outline-none focus:border-[var(--accent-pop)] md:w-72"
          />
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {genres.map((genre) => {
            const active = selectedGenre === genre
            return (
              <button
                key={genre}
                onClick={() => setSelectedGenre(genre)}
                className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
                  active
                    ? 'bg-[var(--accent-pop)] text-white'
                    : 'bg-[var(--bg-page)] text-black hover:bg-[var(--accent-warm)]'
                }`}
              >
                {genre}
              </button>
            )
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {filteredMovies.map((movie) => {
          const isFav = favorites.includes(movie.id)
          return (
            <div
              key={movie.id}
              className="flex flex-col justify-between overflow-hidden rounded-3xl border-2 border-[var(--accent-warm)] bg-[var(--surface-card)] shadow-sm transition hover:-translate-y-1"
            >
              <div>
                <img
                  src={movie.poster}
                  alt={movie.title}
                  className="h-52 w-full object-cover"
                />
                <div className="p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[var(--bg-page)] px-3 py-1 text-xs font-bold text-[var(--accent-main)]">
                      {movie.genre}
                    </span>
                    <span className="text-xs font-bold text-black">
                      {movie.rating} / 10
                    </span>
                  </div>
                  <h2 className="mt-3 text-lg font-bold text-black">
                    {movie.title}
                  </h2>
                  <p className="mt-1 text-xs text-black/70">
                    Released: {movie.year}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 border-t border-[var(--bg-page)] px-4 py-3">
                <Link
                  to={`/movie/${movie.id}`}
                  className="rounded-xl bg-[var(--accent-main)] px-3 py-2 text-xs font-bold text-white transition hover:bg-[var(--accent-pop)]"
                >
                  Details
                </Link>
                <button
                  onClick={() => toggleFavorite(movie.id)}
                  className={`rounded-xl px-3 py-2 text-xs font-bold transition ${
                    isFav
                      ? 'bg-[var(--accent-pop)] text-white'
                      : 'bg-[var(--accent-warm)] text-black'
                  }`}
                >
                  {isFav ? 'Saved' : 'Save'}
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}