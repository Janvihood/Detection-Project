import {
  configureStore,
  combineReducers,
  getDefaultMiddleware,
} from '@reduxjs/toolkit';
import {persistStore, persistReducer} from 'redux-persist';
import AuthSlice from './auth/authSlice';
import counterSlice from './auth/counterSlice';
import AsyncStorage from '@react-native-community/async-storage';

let persistConfict = {
  key: 'root',
  version: 1,
  storage: AsyncStorage,
};
let rootReducer = combineReducers({
  counter: counterSlice,
  auth: AuthSlice,
});

let persistedReducer = persistReducer(persistConfict, rootReducer);
export const store = configureStore({
  reducer: persistedReducer,
  middleware: getDefaultMiddleware({
    serializableCheck: false,
  }),
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;
