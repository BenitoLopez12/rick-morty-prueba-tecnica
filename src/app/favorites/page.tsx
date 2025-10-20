"use client";

import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import Image from "next/image";
import {
  fetchFavorites,
  removeFromFavorites,
} from "@/store/slices/favoritesSlice";
import { RootState, AppDispatch } from "@/store";
import { FavoriteCharacter } from "@/types/character";
import styles from "./page.module.css";

export default function FavoritesPage() {
  const dispatch = useDispatch<AppDispatch>();
  const { favorites, loading, error } = useSelector(
    (state: RootState) => state.favorites
  );

  useEffect(() => {
    dispatch(fetchFavorites());
  }, [dispatch]);

  const handleRemoveFromFavorites = (characterId: number) => {
    dispatch(removeFromFavorites(characterId));
  };

  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.loading}>
          <div className={styles.spinner}></div>
          <p>Loading favorites...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.container}>
        <div className={styles.error}>
          <h3>Error loading favorites</h3>
          <p>{error}</p>
          <button onClick={() => dispatch(fetchFavorites())}>Try Again</button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>❤️ My Favorites</h1>
        <p className={styles.subtitle}>
          {favorites.length} favorite{" "}
          {favorites.length === 1 ? "character" : "characters"}
        </p>
      </header>

      {favorites.length === 0 ? (
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>💔</div>
          <h3>No favorites yet</h3>
          <p>Start exploring characters and add them to your favorites!</p>
          <button
            className={styles.exploreButton}
            onClick={() => window.history.back()}>
            Explore Characters
          </button>
        </div>
      ) : (
        <div className={styles.favoritesGrid}>
          {favorites.map((character: FavoriteCharacter) => (
            <div key={character.id} className={styles.favoriteCard}>
              <div className={styles.imageContainer}>
                <Image
                  src={character.image}
                  alt={character.name}
                  width={300}
                  height={300}
                  className={styles.characterImage}
                />
                <div
                  className={`${styles.status} ${
                    styles[character.status.toLowerCase()]
                  }`}>
                  {character.status}
                </div>
              </div>

              <div className={styles.cardContent}>
                <h3 className={styles.characterName}>{character.name}</h3>
                <p className={styles.characterSpecies}>{character.species}</p>

                <div className={styles.characterDetails}>
                  <div className={styles.detail}>
                    <span className={styles.detailLabel}>Origin:</span>
                    <span className={styles.detailValue}>
                      {character.origin.name}
                    </span>
                  </div>

                  <div className={styles.detail}>
                    <span className={styles.detailLabel}>Location:</span>
                    <span className={styles.detailValue}>
                      {character.location.name}
                    </span>
                  </div>

                  <div className={styles.detail}>
                    <span className={styles.detailLabel}>Gender:</span>
                    <span className={styles.detailValue}>
                      {character.gender}
                    </span>
                  </div>
                </div>

                <button
                  className={styles.removeButton}
                  onClick={() => handleRemoveFromFavorites(character.id)}>
                  <span className="material-icons">favorite</span>
                  Remove from favorites
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <button
        className={styles.backButton}
        onClick={() => window.history.back()}>
        <span className="material-icons">arrow_back</span>
        Back to Characters
      </button>
    </div>
  );
}
