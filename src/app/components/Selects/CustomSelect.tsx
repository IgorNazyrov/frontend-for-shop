'use client'

import styles from "./Selects.module.css";
import React, { useState, useEffect, useRef, useCallback } from "react";

interface SelectProps {
  name: string;
  options: string[];
  value: string;
  onChange: (event: { target: { name: string; value: string } }) => void;
}

export const CustomSelect = ({
  name,
  options,
  value,
  onChange,
}: SelectProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [crossInstead, setCrossInstead] = useState(false);
  const selectRef = useRef<HTMLDivElement | null>(null);

  const handleSelect = (val: string) => {
    onChange({ target: { name, value: val } });
    setIsOpen(false);
  };

  const handleReset = (e: React.MouseEvent<HTMLSpanElement>) => {
    e.stopPropagation();
    onChange({ target: { name, value: '' } });
  };

  useEffect(() => {
    setCrossInstead(value !== '' && value !== undefined);
  }, [value]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (selectRef.current && !selectRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const toggleIsOpen = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  return (
    <div className={styles.selectContainer} ref={selectRef}>
      <div
        className={styles.selectHeader}
        onClick={toggleIsOpen}
      >
        {value || options.find((opt) => opt === "")}
        {crossInstead ? (
          <span className={styles.selectCross} onClick={handleReset}>
            ×
          </span>
        ) : (
          <span className={`${styles.selectArrow} ${isOpen ? styles.OpenSelectArrow : ''}`}>
            ▼
          </span>
        )}
      </div>

      {isOpen && (
        <ul className={styles.optionList}>
          {options.map((option) => (
            <li
              key={option}
              className={`${styles.optionItem} ${
                value.includes(option) ? styles.selectedOptionItem : ""
              }`}
              onClick={() => handleSelect(option)}
            >
              {option}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};