"use client";

import { ProductCard } from "@/app/components/ProductCard/ProductCard";
import { CheapAndTopProps } from "./CheapAndTop";

export function ClientCheapAndTop({cheapProducts, topProducts}: CheapAndTopProps) {

  return (
    <>
      <section>
        <h2>Almost for nothing</h2>
        <div className="productsGrid">
          {cheapProducts.map((product) => (
            <ProductCard product={product} key={product.product_id} />
          ))}
        </div>
      </section>
      <section>
        <h2>Top sellers</h2>
        <div className="productsGrid">
          {topProducts.map((product) => (
            <ProductCard product={product} key={product.product_id} />
          ))}
        </div>
      </section>
    </>
  );
}
