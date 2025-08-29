"use client";

import { RootState } from "@/store/store";
import { useSelector } from "react-redux";
import ProductInCart from "./components/ProductInCard/ProductInCart";
import CartTotal from "./components/CartTotal/CartTotal";

export default function Card() {
  const cart = useSelector((state: RootState) => state.cart);
  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0)

  return (
    <>
      <section>
        <h3>Cart</h3>
        <div>
          {cart.map((element) => (
            <ProductInCart product={element} key={element.id}/>
          ))}
        </div>
      </section>
      <CartTotal price={totalPrice}/>
    </>
  );
}
