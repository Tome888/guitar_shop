"use client";

import ModelImage from "../micro_elements/ModelImage";

interface HeroProps {
  imgUrl: string;
  nameModle: string;
}

export default function GuitarSpecsHero({ imgUrl, nameModle }: HeroProps) {
  return (
    <section className="flex flex-col lg:flex-row justify-between items-center w-full hero gap-6">
      {/* On mobile: image on top, text below */}
      <div className="logoGradiant flex items-center justify-center w-full lg:w-[55%] max-w-[800px] aspect-[8/7] relative order-1 lg:order-2 px-6">
        <ModelImage customClass="specsHeroImage" src={imgUrl} alt={nameModle} />
      </div>

      <div className="w-full lg:w-1/3 flex flex-col items-center justify-center gap-4 text-center lg:text-left order-2 lg:order-1">
        <h1 className="text-[32px] lg:text-[40px] font-bold text-zinc-950 px-4">
          {nameModle}
        </h1>
      </div>
    </section>
  );
}
