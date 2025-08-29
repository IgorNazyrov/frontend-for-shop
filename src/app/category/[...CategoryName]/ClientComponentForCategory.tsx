"use client";

import { Button } from "@/app/components/Button/Button";
import { InfiniteScrollProducts } from "@/app/components/InfiniteScrollProducts/InifiniteScrollProducts";
import { MultiSelect } from "@/app/components/Selects/MultiSelect";
import {
  getServerProducts,
  getServerSearchProducts,
} from "@/lib/api/serverProducts";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

export default function ClientComponentForCategory({
  categoriesForSelects,
  categoriesForQuery,
  productName,
}: {
  categoriesForSelects: string[];
  categoriesForQuery: string[];
  productName: string;
}) {
  const [selectedCategories, setSelectedCategories] = useState<string[]>(categoriesForQuery);
  const router = useRouter();

  const handleMultiSelect = (event: {
    target: { name: string; value: string[] };
  }) => {
    setSelectedCategories(() => [...event.target.value])
  };

  console.log(selectedCategories)

  const applyFilters = () => {
    const currentSeacrh = productName || ''

    if (selectedCategories.length > 0) {
      const categoriesPath = selectedCategories.join('/')
      const searchQuery = currentSeacrh ? `?productName=${encodeURIComponent(currentSeacrh)}` : ''
      router.push(`${categoriesPath}${searchQuery}`)
    } else {
      const searchQuery = currentSeacrh ? `?productName=${encodeURIComponent(currentSeacrh)}` : ''
      router.push(`/category${searchQuery}`)
    }
  };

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
        {categoriesForQuery && productName ? (
          <InfiniteScrollProducts query={getServerSearchProducts} productName={productName} categoriesFromUrl={categoriesForQuery}/>
        ) : (
          <InfiniteScrollProducts query={getServerProducts} categoriesFromUrl={categoriesForQuery}/>
        )}
      </section>
    </div>
  );
}
