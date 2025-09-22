"use client"

import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { CartItem } from "../types/cardTypes";
import type { Product } from "../types/productTypes";

const getInitialState = (): CartItem[] => {
  if (typeof window !== "undefined") {
    return JSON.parse(localStorage.getItem('cart') || '[]')
  } 
  return []
}

const initialState: CartItem[] = getInitialState()

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<Product>) => {
      const item = state.find((el) => el.id === action.payload.id)
      if (item) {
        item.quantity++
      } else {
        state.push({ ...action.payload, quantity: 1})
      }
      localStorage.setItem('cart', JSON.stringify(state))
    },
    removeFromCart: (state, action: PayloadAction<number>) => {
      const index = state.findIndex((el) => el.id === action.payload)
      if (index !== -1) {
        state[index].quantity--
        if (state[index].quantity <= 0) {
          state.slice(index, 1)
        }
      }
      localStorage.setItem('cart', JSON.stringify(state))
    },
    setItemQuanity: (state, action: PayloadAction<{id: number; quanity: number}>) => {
      const item = state.find((el) => el.id === action.payload.id)
      if (item) {
        item.quantity = action.payload.quanity
        if (item.quantity <= 0) {
          return state.filter((el) => el.id !== action.payload.id)
        }
      }
      localStorage.setItem('cart', JSON.stringify(state))
    }
  }
})

const cartReducer = cartSlice.reducer

export const { addToCart, removeFromCart } = cartSlice.actions
export { cartReducer }