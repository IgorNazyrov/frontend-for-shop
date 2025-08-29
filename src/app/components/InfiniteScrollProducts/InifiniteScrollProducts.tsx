"use client";

import { NotFullProduct } from "@/types/apiTypes";
import { useState, useEffect, useRef, useCallback } from "react";
import { ProductCard } from "../ProductCard/ProductCard";

interface ServerProducts {
  data: NotFullProduct[];
  pagination: {
    total: number;
    page: number;
    totalPages: number;
    limit: number;
  };
}

interface Props {
  query: (
    page: number,
    limit: number,
    category?: string[],
    productName?: string
  ) => Promise<ServerProducts>;
  productName?: string;
  categoriesFromUrl?: string[];
}

export function InfiniteScrollProducts({
  query,
  productName,
  categoriesFromUrl,
}: Props) {
  const [products, setProducts] = useState<NotFullProduct[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const observer = useRef<IntersectionObserver | null>(null);
  const limit = 12;

  const loadProducts = async () => {
    if (loading || !hasMore) return;

    setLoading(true);
    try {
      const newProducts: ServerProducts = await query(
        page,
        limit,
        categoriesFromUrl,
        productName
      );
      if (Array.isArray(newProducts.data)) {
        setProducts((prev) => [...prev, ...newProducts.data]);
        setHasMore(page < (newProducts.pagination?.totalPages || 1));
        setPage((prev) => prev + 1)
      }
    } catch (error) {
      console.error("Loading products error:", error);
    } finally {
      setLoading(false);
    }
  };

  const lastProductRef = useCallback(
    (node: HTMLElement | null) => {
      if (loading) return;
      if (observer.current) observer.current.disconnect();

      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore) {
          loadProducts()
        }
      });

      if (node) observer.current.observe(node);
    },
    [loading, hasMore]
  );

  useEffect(() => {
    loadProducts();
  }, []);

  return (
    <div className='productsGrid'>
      {products.map((product, index) => {
        if (products.length === index + 1) {
          return (
            <ProductCard product={product} key={index} ref={lastProductRef} />
          );
        }
        return <ProductCard product={product} key={index} />;
      })}
      {loading && <div>Loading...</div>}
      {!hasMore && <div>All products are loaded</div>}
    </div>
  );
}
