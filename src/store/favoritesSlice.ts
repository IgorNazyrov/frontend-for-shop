"use client"

import { NotFullProduct, Product } from "@/types/apiTypes";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const getInitialState = (): Product[] => {
  if (typeof window !== "undefined") {
    return JSON.parse(localStorage.getItem('cart') || '[]')
  } 
  return []
}

const initialState: Product[] | NotFullProduct = getInitialState()

const favoritesSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    toggleToFavorites: (state, action: PayloadAction<Product | NotFullProduct>) => {
      const item = state.find((el) => el.id === action.payload.id);
      if (item) {
        return state.filter((el) => el.id !== action.payload.id);
      } else {
        state.push(action.payload);
      }
      localStorage.setItem("favorites", JSON.stringify(state));
    },
  },
});

const favoritesReducer = favoritesSlice.reducer;

export const { toggleToFavorites } = favoritesSlice.actions;
export { favoritesReducer };
