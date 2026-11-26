"use client";

import { useState } from "react";
import MusicianCard from "../cards/MusicianCard";
import { Musician } from "../page_components/TabSection";

interface MusicianTabProps {
  musiciansArr: Musician[];
}

export default function MusicianTab({ musiciansArr }: MusicianTabProps) {
  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 2;

  const totalPages = Math.ceil(musiciansArr.length / itemsPerPage);

  const startIdx = currentPage * itemsPerPage;
  const visibleMusicians = musiciansArr.slice(
    startIdx,
    startIdx + itemsPerPage
  );

  return (
    <div className="w-full flex flex-col items-center justify-start">
      <div className="w-full grid grid-cols-1 md:grid-cols-2 justify-items-center gap-6 py-6 px-4 max-w-[1100px]">
        {visibleMusicians.map((mus, idx) => (
          <MusicianCard
            key={idx}
            imgUrl={mus.musicianImage}
            nameMusician={mus.name}
          />
        ))}
      </div>

      <div className="flex items-end gap-3 pb-6 h-10">
        {Array.from({ length: totalPages }).map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentPage(idx)}
            aria-label={`Go to page ${idx + 1}`}
            aria-current={currentPage === idx ? "page" : undefined}
            className={`transition-all duration-300 cursor-pointer ease-in-out rounded-full bg-[#D9D9D9] ${
              currentPage === idx ? "w-6 h-6" : "w-3 h-3"
            }`}
          ></button>
        ))}
      </div>
    </div>
  );
}
