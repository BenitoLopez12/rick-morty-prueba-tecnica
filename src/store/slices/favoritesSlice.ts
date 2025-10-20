import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { FavoriteCharacter, FavoritesState } from "@/types/character";

const initialState: FavoritesState = {
  favorites: [],
  loading: false,
  error: null,
};

const favoritesSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    // Actions para manejar loading
    setFavoritesLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },

    setFavoritesError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },

    // Actions para favoritos
    setFavorites: (state, action: PayloadAction<FavoriteCharacter[]>) => {
      state.favorites = action.payload;
    },

    addFavoriteLocal: (state, action: PayloadAction<FavoriteCharacter>) => {
      const exists = state.favorites.find(
        (fav) => fav.id === action.payload.id
      );
      if (!exists) {
        state.favorites.push(action.payload);
      }
    },

    removeFavoriteLocal: (state, action: PayloadAction<number>) => {
      state.favorites = state.favorites.filter(
        (fav) => fav.id !== action.payload
      );
    },

    // Saga actions - estas serán interceptadas por Redux Saga
    fetchFavorites: (state) => {
      state.loading = true;
      state.error = null;
    },

    addToFavorites: (state, action: PayloadAction<FavoriteCharacter>) => {
      state.loading = true;
      state.error = null;
    },

    removeFromFavorites: (state, action: PayloadAction<number>) => {
      state.loading = true;
      state.error = null;
    },
  },
});

export const {
  setFavoritesLoading,
  setFavoritesError,
  setFavorites,
  addFavoriteLocal,
  removeFavoriteLocal,
  fetchFavorites,
  addToFavorites,
  removeFromFavorites,
} = favoritesSlice.actions;

export default favoritesSlice.reducer;
