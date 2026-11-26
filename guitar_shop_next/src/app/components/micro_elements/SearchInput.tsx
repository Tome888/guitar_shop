"use client";

import { useLanguage } from "@/app/providers/LanguageContext";
import { Search } from "lucide-react";

interface SearchInputProps {
  setSearch: (str: string) => void;
}

export default function SearchInput({ setSearch }: SearchInputProps) {
  const { language } = useLanguage();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;

    // Added debounce so the search is not imidiet
    const timeoutId = setTimeout(() => {
      setSearch(value.trim().toLowerCase());
    }, 300);

    return () => clearTimeout(timeoutId);
  };

  return (
    <label className="flex gap-2 w-full sm:w-auto justify-between items-center border cursor-text p-2 transition-colors duration-200 border-gray-200">
      <Search aria-hidden="true" />

      <input
        className="w-[90%]"
        onChange={handleInputChange}
        type="search"
        placeholder={
          language === "mk"
            ? "Пребарај по име"
            : language === "al"
            ? "Kërko sipas emrit"
            : "Search by Name"
        }
      />
    </label>
  );
}
