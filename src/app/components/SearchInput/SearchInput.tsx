"use client"

import { useParams, useRouter } from 'next/navigation';
import styles from './SearchInput.module.css'
import React, { useState } from 'react';

export default function SearchInput() {
  const [inputValue, setInputValue] = useState('')
  const router = useRouter()
  const pathParams = useParams()

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && inputValue.trim() !== '' && inputValue !== 'undefined') {
    const searchQuery = encodeURIComponent(inputValue.trim());
    setInputValue('');

    const currentCategories = pathParams.category;

    if (currentCategories && currentCategories.length > 0) {
      const categoriesArray = Array.isArray(currentCategories) 
        ? currentCategories 
        : [currentCategories];
      
      const validCategories = categoriesArray.filter(cat => cat && cat.length > 0);
      
      if (validCategories.length > 0) {
        router.push(`/category/${validCategories.join('/')}?productName=${searchQuery}`);
        return;
      }
    }

    router.push(`/category/?productName=${searchQuery}`);
    }
  }

  return (
    <>
      <input
        type="text"
        placeholder="Найти товар..."
        name="input-header"
        value={inputValue}
        onChange={(e) => {setInputValue(e.target.value)}}
        onKeyDown={handleKeyDown}
        className={styles.inputHeader}
      />
    </>
  );
}
