import { BrowserRouter, NavLink, Route, Routes } from 'react-router'
import FavoritesPage from './pages/FavoritesPage'
import HomePage from './pages/HomePage'
import MovieDetailsPage from './pages/MovieDetailsPage'
import { useMovieStore } from './store/useMovieStore'

export default function App() {
  const favoritesCount = useMovieStore((state) => state.favorites.length)

  return (
    <BrowserRouter>
      <div className="min-h-screen">
        <header className="border-b-2 border-[var(--accent-warm)] bg-[var(--surface-card)]">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
            <NavLink
              to="/"
              className="text-xl font-extrabold text-[var(--accent-pop)]"
            >
              ReelPop
            </NavLink>
            <nav className="flex items-center gap-4 text-sm font-bold">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive ? 'text-[var(--accent-pop)] underline' : 'text-black'
                }
              >
                Movies
              </NavLink>
              <NavLink
                to="/favorites"
                className={({ isActive }) =>
                  isActive ? 'text-[var(--accent-pop)] underline' : 'text-black'
                }
              >
                Favorites ({favoritesCount})
              </NavLink>
            </nav>
          </div>
        </header>

        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/movie/:id" element={<MovieDetailsPage />} />
            <Route path="/favorites" element={<FavoritesPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}