import { configureStore } from "@reduxjs/toolkit";
import createSagaMiddleware from "redux-saga";
import charactersReducer from "./slices/charactersSlice";
import favoritesReducer from "./slices/favoritesSlice";
import rootSaga from "./sagas";

// Crear middleware de Redux Saga
const sagaMiddleware = createSagaMiddleware();

// Configurar store
export const store = configureStore({
  reducer: {
    characters: charactersReducer,
    favorites: favoritesReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      thunk: false, // Deshabilitamos thunk porque usamos saga
      serializableCheck: {
        ignoredActions: ["persist/PERSIST", "persist/REHYDRATE"],
      },
    }).concat(sagaMiddleware),
});

// Ejecutar sagas
sagaMiddleware.run(rootSaga);

// Tipos para TypeScript
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
