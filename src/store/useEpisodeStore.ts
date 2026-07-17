import { create } from "zustand";
import { Episode } from "../schemas/episodeSchema";
import { fetchEpisodes } from "../api/episodeApi";

type Store = {
  episodes: Episode[];
  selected: Episode | null;
  favorites: string[];
  watched: string[];
  search: string;
  loading: boolean;
  fetch: () => Promise<void>;
  select: (e: Episode | null) => void;
  toggleFavorite: (id: string) => void;
  toggleWatched: (id: string) => void;
  setSearch: (s: string) => void;
};

export const useEpisodeStore = create<Store>((set) => ({
  episodes: [],
  selected: null,
  loading: false,
  search: "",
  favorites: JSON.parse(localStorage.getItem("favs") || "[]"),
  watched: JSON.parse(localStorage.getItem("watched") || "[]"),

  fetch: async () => {
    set({ loading: true });
    const data = await fetchEpisodes();
    set({ episodes: data, loading: false });
  },
  select: (e) => set({ selected: e }),
  toggleFavorite: (id) =>
    set((s) => {
      const favs = s.favorites.includes(id)
        ? s.favorites.filter((f) => f !== id)
        : [...s.favorites, id];
      localStorage.setItem("favs", JSON.stringify(favs));
      return { favorites: favs };
    }),
  toggleWatched: (id) =>
    set((s) => {
      const w = s.watched.includes(id)
        ? s.watched.filter((f) => f !== id)
        : [...s.watched, id];
      localStorage.setItem("watched", JSON.stringify(w));
      return { watched: w };
    }),
  setSearch: (s) => set({ search: s }),
}));
