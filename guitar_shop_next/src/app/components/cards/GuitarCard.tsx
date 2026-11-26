"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import ModelImage from "../micro_elements/ModelImage";

interface GuitarCardProps {
  modelId: string;
  modelImg: string;
  modelName: string;
  modelPrice: number;
}

export default function GuitarCard({
  modelId,
  modelImg,
  modelName,
  modelPrice,
}: GuitarCardProps) {
  const { brandId } = useParams();
  return (
    <Link
      href={`/${brandId}/${modelId}`}
      className="w-full flex flex-col justify-start items-start transform transition-transform duration-300 hover:scale-105"
    >
      {/* i made a component if the url fails then use a placeholder image, thats why the image seems slow loading */}
      <ModelImage src={modelImg} alt={modelName} />
      <h3 className="font-bold text-2xl md:text-3xl">{modelName}</h3>
      <p>${modelPrice}</p>
    </Link>
  );
}
