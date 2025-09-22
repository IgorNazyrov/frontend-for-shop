"use client";

import { Button } from "@/app/components/Button/Button";
import { InfiniteScrollProducts } from "@/app/components/InfiniteScrollProducts/InifiniteScrollProducts";
import { MultiSelect } from "@/app/components/Selects/MultiSelect";
import {
  getServerProducts,
  getServerSearchProducts,
} from "@/lib/api/serverProducts";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

export default function ClientComponentForCategory({
  categoriesForSelects,
  categoriesForQuery,
  productName,
}: {
  categoriesForSelects: string[];
  categoriesForQuery: string[];
  productName: string;
}) {
  const [selectedCategories, setSelectedCategories] = useState<
    string[] | undefined
  >(categoriesForQuery);
  const router = useRouter()
  const [categoriesForQueryState, setCategoriesForQueryState] = useState<string[]>(categoriesForQuery)
  const [productNameState, setProductNameState] = useState<string>(productName)

  const handleMultiSelect = (event: {
    target: { name: string; value: string[] };
  }) => {
    setSelectedCategories(() => [...event.target.value]);
  };

  const applyFilters = () => {
    const currentSeacrh = productName || "";
    const params = new URLSearchParams();

    if (currentSeacrh) {
      params.append("productName", currentSeacrh);
    }

    if (selectedCategories !== undefined && selectedCategories.length > 0) {
      if (Array.isArray(selectedCategories)) {
        params.append("categoriesNames", selectedCategories.join(","));
      } else {
        params.append("categoriesNames", selectedCategories);
      }
    }

    const queryString = params.toString()
    const url = queryString ? `/category?${queryString}` : '/category'
    router.push(url)
  };

  useEffect(() => {
    setCategoriesForQueryState(categoriesForQuery)
    setProductNameState(productName)
  }, [categoriesForQuery, productName])

  return (
    <div>
      <section>
        <div>Category</div>
        <MultiSelect
          name="categorySelect"
          options={categoriesForSelects}
          value={selectedCategories}
          onChange={handleMultiSelect}
        />
        <Button onClick={applyFilters}>Apply filters</Button>
      </section>
      <section>
        {categoriesForQueryState && productNameState ? (
          <InfiniteScrollProducts
            query={getServerSearchProducts}
            productName={productNameState}
            categoriesFromUrl={categoriesForQueryState}
          />
        ) : (
          <InfiniteScrollProducts
            query={getServerProducts}
            categoriesFromUrl={categoriesForQueryState}
          />
        )}
      </section>
    </div>
  );
}
