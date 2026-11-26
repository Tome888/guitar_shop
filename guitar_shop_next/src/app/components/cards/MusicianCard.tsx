"use client";

import MusicianImage from "../micro_elements/MusicianImage";

interface MusicianCardProps {
  imgUrl: string;
  nameMusician: string;
}

export default function MusicianCard({
  imgUrl,
  nameMusician,
}: MusicianCardProps) {
  return (
    <figure className="flex flex-col items-center justify-center w-full max-w-[500px] aspect-square gap-2 p-2 bg-[#FFEFE8]">
      <MusicianImage src={imgUrl} alt={nameMusician} />
      <figcaption className="text-[#666666] text-bigger">{nameMusician}</figcaption>
    </figure>
  );
}
