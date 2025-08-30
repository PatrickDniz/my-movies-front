import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type Film = {
  id: number;
  titulo: string;
  ano_lancamento: string;
  genero: string;
  sinopse: string;
  poster_url: string;
};

interface FavoritesState {
  items: Film[];
}

const loadFavorites = (): Film[] => {
  if (typeof window === "undefined") return [];
  try {
    const stored = localStorage.getItem("favorites");
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

const initialState: FavoritesState = {
  items: loadFavorites(),
};

const favoritesSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    toggleFavorite: (state, action: PayloadAction<Film>) => {
      const exists = state.items.find((f) => f.id === action.payload.id);
      if (exists) {
        state.items = state.items.filter((f) => f.id !== action.payload.id);
      } else {
        state.items.push(action.payload);
      }
    },
  },
});

export const { toggleFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;
