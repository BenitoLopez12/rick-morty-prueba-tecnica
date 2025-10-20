import axios from 'axios';
import { ApiResponse, Character } from '@/types/character';

const API_BASE_URL = 'https://rickandmortyapi.com/api';

const rickMortyApi = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para manejar errores
rickMortyApi.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('Rick & Morty API Error:', error);
    return Promise.reject(error);
  }
);

export const characterService = {
  // Obtener todos los personajes con paginación
  getAllCharacters: async (page: number = 1): Promise<ApiResponse> => {
    const response = await rickMortyApi.get(`/character?page=${page}`);
    return response.data;
  },

  // Buscar personajes por nombre
  searchCharacters: async (name: string, page: number = 1): Promise<ApiResponse> => {
    const response = await rickMortyApi.get(`/character?name=${name}&page=${page}`);
    return response.data;
  },

  // Obtener un personaje por ID
  getCharacterById: async (id: number): Promise<Character> => {
    const response = await rickMortyApi.get(`/character/${id}`);
    return response.data;
  },

  // Obtener múltiples personajes por IDs
  getMultipleCharacters: async (ids: number[]): Promise<Character[]> => {
    const idsString = ids.join(',');
    const response = await rickMortyApi.get(`/character/${idsString}`);
    return Array.isArray(response.data) ? response.data : [response.data];
  },
};