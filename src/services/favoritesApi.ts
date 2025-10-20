import axios from 'axios';
import { FavoriteCharacter } from '@/types/character';

const FAVORITES_API_URL = 'http://localhost:3001';

const favoritesApi = axios.create({
  baseURL: FAVORITES_API_URL,
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para manejar errores
favoritesApi.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('Favorites API Error:', error);
    return Promise.reject(error);
  }
);

export const favoritesService = {
  // Obtener todos los favoritos
  getFavorites: async (): Promise<FavoriteCharacter[]> => {
    const response = await favoritesApi.get('/favorites');
    return response.data;
  },

  // Agregar personaje a favoritos
  addToFavorites: async (character: FavoriteCharacter): Promise<FavoriteCharacter> => {
    const response = await favoritesApi.post('/favorites', character);
    return response.data;
  },

  // Remover personaje de favoritos
  removeFromFavorites: async (id: number): Promise<void> => {
    await favoritesApi.delete(`/favorites/${id}`);
  },

  // Verificar si un personaje está en favoritos
  isFavorite: async (characterId: number): Promise<boolean> => {
    try {
      const favorites = await favoritesService.getFavorites();
      return favorites.some(fav => fav.id === characterId);
    } catch (error) {
      return false;
    }
  },

  // Obtener favorito específico
  getFavoriteById: async (id: number): Promise<FavoriteCharacter | null> => {
    try {
      const response = await favoritesApi.get(`/favorites/${id}`);
      return response.data;
    } catch (error) {
      return null;
    }
  },
};