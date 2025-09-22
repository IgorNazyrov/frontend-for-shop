"use client";

import { Button } from "@/app/components/Button/Button";
import Link from "next/link";

export default function CartTotal({price}: {price: number}) {
  return (
    <section>
      <div>
        <span>Subtotal</span>
        <span>{price}</span>
      </div>
      <div>Delivery</div>
      <div>
        <span>Total</span>
        <span>{price}</span>
      </div>
      <Link href={''}>
        <Button>Place an order</Button>
      </Link>
    </section>
  );
}
