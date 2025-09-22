"use client";

import styles from "./Selects.module.css";
import React, { useState, useEffect, useRef, useCallback } from "react";

interface SelectProps {
  name: string;
  options: string[];
  value: string[] | undefined;
  onChange: (event: { target: { name: string; value: string[] } }) => void;
}

export const MultiSelect = ({
  name,
  options,
  value,
  onChange,
}: SelectProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [crossInstead, setCrossInstead] = useState(false);
  const selectRef = useRef<HTMLDivElement | null>(null);

  console.log(value);

  const handleSelect = (val: string) => {
    if (value !== undefined) {
      const currentValues = Array.isArray(value)
        ? value.flatMap((v) => (v.includes(",") ? v.split(",") : v))
        : [];

      const newValue = currentValues.includes(val)
        ? currentValues.filter((v: string) => v !== val)
        : [...currentValues, val];

      onChange({ target: { name, value: newValue } });
    }
  };

  const handleReset = (e: React.MouseEvent<HTMLSpanElement>) => {
    e.stopPropagation();
    onChange({ target: { name, value: [] } });
  };

  useEffect(() => {
    if (value !== undefined) {
      setCrossInstead(value.length === 0 && value !== undefined);
    }
  }, [value]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        selectRef.current &&
        !selectRef.current.contains(event.target as Node)
      ) {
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
      <div className={styles.selectHeader} onClick={toggleIsOpen}>
        {/* {value || options.find((opt) => opt === "")} */}
        {Array.isArray(value) && value.length > 0
          ? value.join(", ")
          : "Select options"}
        {crossInstead ? (
          <span className={styles.selectCross} onClick={handleReset}>
            ×
          </span>
        ) : (
          <span
            className={`${styles.selectArrow} ${
              isOpen ? styles.openSelectArrow : ""
            }`}
          >
            ▼
          </span>
        )}
      </div>

      {isOpen &&
        options !== undefined &&
        Array.isArray(options) &&
        Array.isArray(value) && (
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
