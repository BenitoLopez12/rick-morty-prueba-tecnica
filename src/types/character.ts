export interface Character {
  id: number;
  name: string;
  status: "Alive" | "Dead" | "unknown";
  species: string;
  type: string;
  gender: "Female" | "Male" | "Genderless" | "unknown";
  origin: {
    name: string;
    url: string;
  };
  location: {
    name: string;
    url: string;
  };
  image: string;
  episode: string[];
  url: string;
  created: string;
}

export interface ApiResponse {
  info: {
    count: number;
    pages: number;
    next: string | null;
    prev: string | null;
  };
  results: Character[];
}

export interface FavoriteCharacter extends Character {
  favoriteId?: string;
}

export interface CharactersState {
  characters: Character[];
  selectedCharacter: Character | null;
  loading: boolean;
  error: string | null;
  searchTerm: string;
  currentPage: number;
  hasNextPage: boolean;
}

export interface FavoritesState {
  favorites: FavoriteCharacter[];
  loading: boolean;
  error: string | null;
}
