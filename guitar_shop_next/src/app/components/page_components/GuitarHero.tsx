"use client";

import { useLanguage } from "@/app/providers/LanguageContext";
import shop from "../../../../translations/shop";
import { useParams } from "next/navigation";
import { useBrandContext } from "@/app/providers/BrandContext";

export default function GuitarHero() {
  const { language } = useLanguage();
  const t = shop[language];
  const { brandId } = useParams();
  const { brands, loading } = useBrandContext();

  const selectedBrand = brands.find((brand) => brand.id === brandId);

  return (
    <section className="flex flex-col-reverse lg:flex-row justify-between items-center w-full hero gap-4 lg:gap-8">
      {/* Text Section */}
      <div className="w-full lg:w-1/3 flex flex-col items-center justify-center gap-4 text-center lg:text-left px-4 lg:pl-[clamp(1rem,4vw,4rem)]">
        <h1 className="text-[32px] sm:text-[40px] font-bold text-zinc-950">
          {t.titleHero}
        </h1>
        <p className="text-base sm:text-lg text-[rgba(102,102,102,1)] w-full max-w-[600px] mx-auto lg:mx-0">
          {t.underTitle.replace("{brand}", selectedBrand?.name ?? "")}
        </p>
      </div>

      {/* Brand Image Section */}
      <div className="logoGradiant flex items-center justify-center w-full lg:w-[55%] max-w-[800px] aspect-[8/7] relative">
        {loading && <div className="spinner"></div>}

        {!loading && selectedBrand && (
          <img
            src={selectedBrand.image}
            alt={`${selectedBrand.name} logo`}
            className="max-h-[50%] sm:max-h-[55%] md:max-h-[60%] max-w-[50%] sm:max-w-[55%] md:max-w-[60%] object-contain filter grayscale opacity-55"
          />
        )}
      </div>
    </section>
  );
}
