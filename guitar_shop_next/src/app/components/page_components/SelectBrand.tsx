"use client";

import Link from "next/link";
import Image from "next/image";
import { useBrandContext } from "@/app/providers/BrandContext";
import { useLanguage } from "@/app/providers/LanguageContext";
import home from "../../../../translations/home";
import Loading from "../suspense/Loading";
import ErrComponent from "../suspense/ErrComponent";

export default function SelectBrand() {
  const { brands, loading, error } = useBrandContext();
  const { language } = useLanguage();
  const t = home[language];

  if (loading) return <Loading msg={"Loading..."} />;
  if (error) return <ErrComponent errMsg={error} />;

  return (
    <section
      id="brands"
      className="w-full flex flex-col justify-center items-center gap-1 pt-14 pb-14 sm:pt-14 sm:pb-14 px-4 scroll-mt-24"
    >
      <h2 className="text-2xl sm:text-3xl md:text-[44px] font-bold text-zinc-950 text-center">
        {t.brandSecTitle}
      </h2>
      <p className="text-base sm:text-lg text-[rgba(102,102,102,1)] text-center mb-6 max-w-[600px]">
        {t.smallBrandSecTitle}
      </p>

      <ul className="flex flex-wrap items-center justify-center w-full max-w-[1100px] gap-4">
        {brands.map((brand) => (
          <li
            key={brand.id}
            className="relative w-[40%] sm:w-[30%] md:w-[18%] h-[80px] sm:h-[90px] md:h-[100px] transform transition-transform duration-300 hover:scale-105"
          >
            <Link
              href={`/${brand.id}`}
              aria-label={brand.name}
              className="absolute inset-0 block"
            >
            <Image
              src={brand.image}
              alt={brand.name}
              fill
              className="object-contain filter grayscale opacity-55"
              sizes="(max-width: 640px) 40vw, (max-width: 768px) 30vw, 150px"
              priority
            />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
