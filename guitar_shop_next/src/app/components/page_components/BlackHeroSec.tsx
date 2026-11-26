import { useLanguage } from "@/app/providers/LanguageContext";
import home from "../../../../translations/home";
import { Shapes, Truck, Wallet } from "lucide-react";

export default function BlackHeroSec() {
  const { language } = useLanguage();
  const t = home[language];

  return (
    <section className="w-full bg-[#121212] flex flex-col justify-center items-center gap-20 pt-20 pb-20 px-4">
      <h2 className="text-2xl sm:text-3xl md:text-[44px] text-amber-50 text-center">
        {t.blackSecTitle}
      </h2>

      <ul className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 justify-items-center gap-12 md:gap-6">
        {/* Card 1 */}
        <li className="flex flex-col items-center justify-center text-center max-w-[300px]">
          <div className="bg-[#262626] mb-6 p-3 rounded-lg flex items-center justify-center" aria-hidden="true">
            <Shapes color="#FFFFFF" />
          </div>
          <h3 className="text-white tracking-[0.08em] font-bold text-lg uppercase">
            {t.badges[0].title}
          </h3>
          <p className="text-[#666666] text-[16px]">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Earum,
            officia!
          </p>
        </li>

        {/* Card 2 */}
        <li className="flex flex-col items-center justify-center text-center max-w-[300px]">
          <div className="bg-[#262626] mb-6 p-3 rounded-lg flex items-center justify-center" aria-hidden="true">
            <Truck color="#FFFFFF" />
          </div>
          <h3 className="text-white tracking-[0.08em] font-bold text-lg uppercase">
            {t.badges[1].title}
          </h3>
          <p className="text-[#666666] text-[16px]">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Earum,
            officia!
          </p>
        </li>

        {/* Card 3 */}
        <li className="flex flex-col items-center justify-center text-center max-w-[300px]">
          <div className="bg-[#262626] mb-6 p-3 rounded-lg flex items-center justify-center" aria-hidden="true">
            <Wallet color="#FFFFFF" />
          </div>
          <h3 className="text-white tracking-[0.08em] font-bold text-lg uppercase">
            {t.badges[2].title}
          </h3>
          <p className="text-[#666666] text-[16px]">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Earum,
            officia!
          </p>
        </li>
      </ul>
    </section>
  );
}
