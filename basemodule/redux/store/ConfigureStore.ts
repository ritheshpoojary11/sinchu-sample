import { configureStore, combineReducers, Action, ThunkAction } from '@reduxjs/toolkit';
import { persistReducer, persistStore, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from 'redux-persist';
import * as FileSystem from 'expo-file-system';
import { createExpoFileSystemStorage } from 'redux-persist-expo-file-system-storage';

const createSagaMiddleware = require('redux-saga').default;

import authReducer from '@/appmodule/authmodule/redux/reducer/authreducer';
import IndexSagas from '../../saga/index-sagas';
console.log("FS directory:", FileSystem.documentDirectory);
// FileSystem storage
const expoFileSystemStorage = createExpoFileSystemStorage({
  storagePath: `${FileSystem.documentDirectory}persistStore/`,
  encoding: FileSystem.EncodingType.UTF8,
  debug: true,
});

// Persist config
const persistConfig = {
  key: 'root',
  storage: expoFileSystemStorage,
  whitelist: ['authState'],
};

// Root reducer
const reducer = combineReducers({
  authState: authReducer,
});

// Persisted reducer
const persistedReducer = persistReducer(persistConfig, reducer);

// Saga
const sagaMiddleware = createSagaMiddleware();

// Store
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }).concat(sagaMiddleware),
  devTools: __DEV__,
});

// Run sagas
sagaMiddleware.run(IndexSagas);

// Persistor
export const persistor = persistStore(store);

// Types
export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof reducer>;
export type AppThunk<ReturnType = void> = ThunkAction<ReturnType, RootState, unknown, Action<string>>;

export default { store, persistor };
