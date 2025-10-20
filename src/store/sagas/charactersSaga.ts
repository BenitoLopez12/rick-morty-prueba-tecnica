import { call, put, takeEvery, takeLatest } from 'redux-saga/effects';
import { PayloadAction } from '@reduxjs/toolkit';
import { characterService } from '@/services/rickMortyApi';
import { 
  setCharacters, 
  setSelectedCharacter, 
  setLoading, 
  setError,
  setCurrentPage,
  setHasNextPage
} from '@/store/slices/charactersSlice';
import { Character, ApiResponse } from '@/types/character';

// Saga para obtener personajes
function* fetchCharactersSaga(action: PayloadAction<{ page?: number; name?: string }>) {
  try {
    const { page = 1, name } = action.payload;
    
    let response: ApiResponse;
    if (name) {
      response = yield call(characterService.searchCharacters, name, page);
    } else {
      response = yield call(characterService.getAllCharacters, page);
    }

    yield put(setCharacters(response.results));
    yield put(setCurrentPage(page));
    yield put(setHasNextPage(!!response.info.next));
    
    // Si no hay personaje seleccionado y hay resultados, seleccionar el primero
    if (response.results.length > 0) {
      yield put(setSelectedCharacter(response.results[0]));
    }
    
    yield put(setLoading(false));
  } catch (error: any) {
    yield put(setError(error?.response?.data?.error || 'Error loading characters'));
    yield put(setLoading(false));
  }
}

// Saga para obtener personaje por ID
function* fetchCharacterByIdSaga(action: PayloadAction<number>) {
  try {
    const character: Character = yield call(characterService.getCharacterById, action.payload);
    yield put(setSelectedCharacter(character));
    yield put(setLoading(false));
  } catch (error: any) {
    yield put(setError(error?.response?.data?.error || 'Error loading character'));
    yield put(setLoading(false));
  }
}

// Saga para búsqueda de personajes
function* searchCharactersSaga(action: PayloadAction<string>) {
  try {
    const searchTerm = action.payload;
    
    if (!searchTerm.trim()) {
      // Si está vacío, cargar personajes por defecto
      yield call(fetchCharactersSaga, { type: 'characters/fetchCharacters', payload: { page: 1 } });
      return;
    }

    const response: ApiResponse = yield call(characterService.searchCharacters, searchTerm);
    
    yield put(setCharacters(response.results));
    yield put(setCurrentPage(1));
    yield put(setHasNextPage(!!response.info.next));
    
    if (response.results.length > 0) {
      yield put(setSelectedCharacter(response.results[0]));
    } else {
      yield put(setSelectedCharacter(null));
    }
    
    yield put(setLoading(false));
  } catch (error: any) {
    yield put(setError('No characters found'));
    yield put(setCharacters([]));
    yield put(setSelectedCharacter(null));
    yield put(setLoading(false));
  }
}

// Watcher sagas
export function* charactersSaga() {
  yield takeEvery('characters/fetchCharacters', fetchCharactersSaga);
  yield takeEvery('characters/fetchCharacterById', fetchCharacterByIdSaga);
  yield takeLatest('characters/searchCharacters', searchCharactersSaga);
}