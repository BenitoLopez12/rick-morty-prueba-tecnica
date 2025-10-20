import { call, put, takeEvery } from 'redux-saga/effects';
import { PayloadAction } from '@reduxjs/toolkit';
import { favoritesService } from '@/services/favoritesApi';
import {
  setFavorites,
  setFavoritesLoading,
  setFavoritesError,
  addFavoriteLocal,
  removeFavoriteLocal
} from '@/store/slices/favoritesSlice';
import { FavoriteCharacter } from '@/types/character';

// Saga para obtener favoritos
function* fetchFavoritesSaga() {
  try {
    const favorites: FavoriteCharacter[] = yield call(favoritesService.getFavorites);
    yield put(setFavorites(favorites));
    yield put(setFavoritesLoading(false));
  } catch (error) {
    yield put(setFavoritesError('Error loading favorites'));
    yield put(setFavoritesLoading(false));
  }
}

// Saga para agregar a favoritos
function* addToFavoritesSaga(action: PayloadAction<FavoriteCharacter>) {
  try {
    const character = action.payload;
    
    // Agregar favoriteId único si no lo tiene
    const favoriteCharacter = {
      ...character,
      favoriteId: `fav_${character.id}_${Date.now()}`
    };

    // Guardar en JSON Server
    const savedFavorite: FavoriteCharacter = yield call(
      favoritesService.addToFavorites, 
      favoriteCharacter
    );
    
    // Actualizar estado local
    yield put(addFavoriteLocal(savedFavorite));
    yield put(setFavoritesLoading(false));
  } catch (error) {
    yield put(setFavoritesError('Error adding to favorites'));
    yield put(setFavoritesLoading(false));
  }
}

// Saga para remover de favoritos
function* removeFromFavoritesSaga(action: PayloadAction<number>) {
  try {
    const characterId = action.payload;
    
    // Encontrar el favorito por character ID para obtener el favoriteId
    const favorites: FavoriteCharacter[] = yield call(favoritesService.getFavorites);
    const favoriteToRemove = favorites.find(fav => fav.id === characterId);
    
    if (favoriteToRemove && favoriteToRemove.favoriteId) {
      // Remover de JSON Server usando el favoriteId
      yield call(favoritesService.removeFromFavorites, parseInt(favoriteToRemove.favoriteId.split('_')[1]));
    }
    
    // Actualizar estado local
    yield put(removeFavoriteLocal(characterId));
    yield put(setFavoritesLoading(false));
  } catch (error) {
    yield put(setFavoritesError('Error removing from favorites'));
    yield put(setFavoritesLoading(false));
  }
}

// Watcher sagas
export function* favoritesSaga() {
  yield takeEvery('favorites/fetchFavorites', fetchFavoritesSaga);
  yield takeEvery('favorites/addToFavorites', addToFavoritesSaga);
  yield takeEvery('favorites/removeFromFavorites', removeFromFavoritesSaga);
}