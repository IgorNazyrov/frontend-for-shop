import type { Product } from "./apiTypes";

export interface CartItem extends Product {
  quantity: number
}