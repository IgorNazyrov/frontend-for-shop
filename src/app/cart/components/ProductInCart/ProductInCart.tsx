"use client"

import { CartItem } from "@/types/cardTypes";
import Image from "next/image";
import reason from "../../../../../public/image/Reason.png"
import { PlusOutlined, MinusOutlined } from '@ant-design/icons'
import { addToCart, removeFromCart } from "@/store/cartSlice";
import { useDispatch } from "react-redux";

interface ProductInCartProps {
  product: CartItem
}

export default function ProdctInCart({product}: ProductInCartProps) {
  const dispatch = useDispatch()

  return (
    <div key={product.id}>
      <Image
        src={
          (product.images && product.images.length && product.images[0]) ||
          product.thumbnail ||
          reason
        }
        width={50}
        height={50}
        alt={product.title}
      />
      <div>{product.title}</div>
      <button onClick={() => dispatch(removeFromCart(product.id))}>
        <MinusOutlined />
      </button>
      <div>
        {product.quantity}
      </div>
      <button onClick={() => dispatch(addToCart(product))}>
        <PlusOutlined />
      </button>
      <div>
        {product.price}$
      </div>
    </div>
  );
}
