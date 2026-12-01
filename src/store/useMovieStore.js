import { create } from 'zustand'

const initialMovies = [
  {
    id: 1,
    title: 'Sunlit Harbor',
    year: 2025,
    genre: 'Drama',
    rating: 8.6,
    poster: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=800&q=80',
    description: 'A warm coastal story about friendship, music, and starting fresh by the sea.'
  },
  {
    id: 2,
    title: 'Midnight Neon',
    year: 2026,
    genre: 'Sci-Fi',
    rating: 8.9,
    poster: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80',
    description: 'An engineer discovers an old signal tower that connects two different timelines.'
  },
  {
    id: 3,
    title: 'Paper Lanterns',
    year: 2024,
    genre: 'Comedy',
    rating: 8.1,
    poster: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=800&q=80',
    description: 'Three neighbors team up to run a chaotic night market food stall.'
  },
  {
    id: 4,
    title: 'Red Horizon',
    year: 2025,
    genre: 'Adventure',
    rating: 8.4,
    poster: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=800&q=80',
    description: 'A desert road trip filled with map riddles, old trucks, and unexpected allies.'
  }
]

export const useMovieStore = create((set) => ({
  movies: initialMovies,
  searchQuery: '',
  selectedGenre: 'All',
  favorites: [1],
  setSearchQuery: (query) => set({ searchQuery: query }),
  setSelectedGenre: (genre) => set({ selectedGenre: genre }),
  toggleFavorite: (id) =>
    set((state) => {
      const exists = state.favorites.includes(id)
      return {
        favorites: exists
          ? state.favorites.filter((item) => item !== id)
          : [...state.favorites, id],
      }
    }),
}))