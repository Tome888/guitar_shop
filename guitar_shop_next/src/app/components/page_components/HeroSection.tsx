"use client";

import { useLanguage } from "@/app/providers/LanguageContext";
import home from "../../../../translations/home";

export default function HeroSection() {
  const { language } = useLanguage();
  const t = home[language];

  return (
    <section className="flex flex-col-reverse lg:flex-row justify-between items-center w-full hero gap-6 pb-6 lg:pb-0">
      {/* Text */}
      <div className="w-full lg:w-1/3 flex flex-col items-center justify-center gap-4 text-center lg:text-left">
        <h1 className="text-[32px] sm:text-[40px] lg:text-[56px] font-bold text-zinc-950 text-center px-4 lg:px-0">
          {t.heroTitle}
        </h1>
        <p className="text-base sm:text-lg text-[rgba(102,102,102,1)] w-[90%] lg:w-[50%] text-center">
          {t.smallHeroTitle}
        </p>
      </div>

      {/* Image */}
      <div
        className="testImage w-full lg:w-[62%] max-w-[900px] aspect-[9/8]"
        role="img"
        aria-label="Electric guitar resting on two amplifiers"
      ></div>
    </section>
  );
}
