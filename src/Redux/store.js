// src/store/store.js
import { configureStore, combineReducers } from "@reduxjs/toolkit";
import storage from "redux-persist/lib/storage";
import { persistReducer, persistStore } from "redux-persist";
import cartReducer from "./features/cartSlice";
import productsReducer from "./features/productsSlice"; // ✅ import your slice

const rootReducer = combineReducers({
  cart: cartReducer,
  products: productsReducer, // ✅ register it here
});

const persistConfig = {
  key: "root",
  storage,
  whitelist: ["cart"], // only persist cart data
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
});

export const persistor = persistStore(store);
