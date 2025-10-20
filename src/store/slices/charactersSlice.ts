import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Character, CharactersState } from "@/types/character";

const initialState: CharactersState = {
  characters: [],
  selectedCharacter: null,
  loading: false,
  error: null,
  searchTerm: "",
  currentPage: 1,
  hasNextPage: false,
};

const charactersSlice = createSlice({
  name: "characters",
  initialState,
  reducers: {
    // Actions para manejar loading
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },

    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },

    // Actions para personajes
    setCharacters: (state, action: PayloadAction<Character[]>) => {
      state.characters = action.payload;
    },

    setSelectedCharacter: (state, action: PayloadAction<Character | null>) => {
      state.selectedCharacter = action.payload;
    },

    // Actions para búsqueda
    setSearchTerm: (state, action: PayloadAction<string>) => {
      state.searchTerm = action.payload;
    },

    // Actions para paginación
    setCurrentPage: (state, action: PayloadAction<number>) => {
      state.currentPage = action.payload;
    },

    setHasNextPage: (state, action: PayloadAction<boolean>) => {
      state.hasNextPage = action.payload;
    },

    // Saga actions - estas serán interceptadas por Redux Saga
    fetchCharacters: (
      state,
      action: PayloadAction<{ page?: number; name?: string }>
    ) => {
      state.loading = true;
      state.error = null;
    },

    fetchCharacterById: (state, action: PayloadAction<number>) => {
      state.loading = true;
      state.error = null;
    },

    searchCharacters: (state, action: PayloadAction<string>) => {
      state.loading = true;
      state.error = null;
      state.searchTerm = action.payload;
    },
  },
});

export const {
  setLoading,
  setError,
  setCharacters,
  setSelectedCharacter,
  setSearchTerm,
  setCurrentPage,
  setHasNextPage,
  fetchCharacters,
  fetchCharacterById,
  searchCharacters,
} = charactersSlice.actions;

export default charactersSlice.reducer;
