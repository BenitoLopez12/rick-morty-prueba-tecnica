'use client';

import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Image from "next/image";
import styles from "./charactersCardApp.module.css";
import { fetchCharacters, searchCharacters, setSelectedCharacter } from '@/store/slices/charactersSlice';
import { fetchFavorites, addToFavorites, removeFromFavorites } from '@/store/slices/favoritesSlice';

const CharactersCardApp = () => {
  const dispatch = useDispatch();
  const [searchTerm, setSearchTerm] = useState('');
  
  // Estados de Redux
  const { characters, selectedCharacter, loading, error } = useSelector(state => state.characters);
  const { favorites, loading: favoritesLoading } = useSelector(state => state.favorites);

  // Cargar datos iniciales
  useEffect(() => {
    dispatch(fetchCharacters({ page: 1 }));
    dispatch(fetchFavorites());
  }, [dispatch]);

  // Manejar búsqueda
  const handleSearch = (e) => {
    const term = e.target.value;
    setSearchTerm(term);
    
    if (term.trim()) {
      dispatch(searchCharacters(term));
    } else {
      dispatch(fetchCharacters({ page: 1 }));
    }
  };

  // Manejar selección de personaje
  const handleCharacterSelect = (character) => {
    dispatch(setSelectedCharacter(character));
  };

  // Verificar si un personaje es favorito
  const isFavorite = (characterId) => {
    return favorites.some(fav => fav.id === characterId);
  };

  // Manejar toggle de favorito
  const handleToggleFavorite = (character) => {
    if (isFavorite(character.id)) {
      dispatch(removeFromFavorites(character.id));
    } else {
      dispatch(addToFavorites(character));
    }
  };
  if (loading && characters.length === 0) {
    return (
      <div className={styles.charactersAppContainer}>
        <div className={styles.loadingContainer}>
          <div className={styles.spinner}></div>
          <p>Loading characters...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.charactersAppContainer}>
        <div className={styles.errorContainer}>
          <h3>Error loading characters</h3>
          <p>{error}</p>
          <button onClick={() => dispatch(fetchCharacters({ page: 1 }))}>
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className={styles.charactersAppContainer}>
        <div className={styles.singleCharacterContent}>
            {selectedCharacter && (
              <>
                <span className={`${styles.statusIndicator} ${styles[selectedCharacter.status.toLowerCase()]}`}>
                  {selectedCharacter.status.toUpperCase()}
                </span>
                <Image 
                  src={selectedCharacter.image} 
                  className={styles.imageCharacterMain} 
                  alt={selectedCharacter.name} 
                  width={500} 
                  height={0} 
                />
                <div className={styles.characterInfo}>
                    <p style={{color: 'var(--color-green)', fontSize: '18px'}}>
                      {selectedCharacter.name}
                    </p>
                    <p style={{marginTop: '10px'}}>{selectedCharacter.species}</p>
                    <p>{selectedCharacter.type || 'No additional type'}</p>

                    <div style={{display: 'flex', justifyContent:'space-between', marginTop: '30px'}}>
                        <article style={{textAlign: 'center'}}>
                            <p style={{color: 'var(--color-green)'}}>Origin</p>
                            <p>{selectedCharacter.origin.name}</p>
                        </article>
                        <article style={{textAlign: 'center'}}>
                            <p style={{color: 'var(--color-green)'}}>Location</p>
                            <p>{selectedCharacter.location.name}</p>
                        </article>
                        <article style={{textAlign: 'center'}}>
                            <p style={{color: 'var(--color-green)'}}>Gender</p>
                            <p>{selectedCharacter.gender}</p>
                        </article>
                        <article style={{textAlign: 'center'}}>
                            <p style={{color: 'var(--color-green)'}}>Episodes</p>
                            <p>{selectedCharacter.episode.length}</p>
                        </article>
                    </div>

                </div>
              </>
            )}
        </div>
        <div className={styles.charactersPagination}>
            <div className={styles.searchContainer}>
                <label htmlFor="search">
                    <span className="material-icons">search</span>  
                </label>
                <input 
                    id="search"
                    type="search" 
                    placeholder="Find your character..." 
                    className={styles.searchInput}
                    autoComplete="off"
                    spellCheck="false"
                    value={searchTerm}
                    onChange={handleSearch}
                />
            </div>

            <div className={styles.charactersMenu}>
                {characters.map((character) => (
                  <button 
                    key={character.id}
                    className={`${styles.characterButton} ${selectedCharacter?.id === character.id ? styles.selected : ''}`}
                    onClick={() => handleCharacterSelect(character)}
                  >
                      <span>{character.name.toUpperCase()}</span>
                      <div className={styles.characterImageItem}>
                          <Image 
                            src={character.image} 
                            alt={character.name} 
                            width={200} 
                            height={0} 
                          />
                      </div>
                      <button 
                        className={`${styles.likeButton} ${isFavorite(character.id) ? styles.liked : ''}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleToggleFavorite(character);
                        }}
                        disabled={favoritesLoading}
                      >
                          <i className="material-icons-outlined">
                            favorite_border
                          </i>
                          <span>Like</span>
                      </button>
                  </button>
                ))}
                
                {characters.length === 0 && !loading && (
                  <div className={styles.noCharacters}>
                    <p>No characters found</p>
                  </div>
                )}
            </div>

            <button className={styles.favoriteButton}>
                <span>FAVS</span>
                <div className={styles.favoritesList}>
                    <ul>
                        {favorites.length === 0 ? (
                            <li><span>No favorites yet</span></li>
                        ) : (
                            favorites.map((favorite) => (
                                <li key={favorite.id}>
                                    <span>{favorite.name}</span>
                                </li>
                            ))
                        )}
                    </ul>
                </div>
            </button>
        </div>
      </div>
    </div>
  );
};

export default CharactersCardApp;