// "use client";

// import Link from "next/link";
// import { useLanguage } from "../providers/LanguageContext";
// import LanguageToggle from "./micro_elements/LanguageToggle";
// import { Facebook, Instagram, Mail, MapPin, Twitter } from "lucide-react";
// import home from "../../../translations/home";
// import Image from "next/image";
// export default function Footer() {
//   const { language } = useLanguage();
//   const t = home[language];

//   return (
//     <footer className="flex justify-center items-center w-full flex-col bg-[#EEEEEE] ">
//       <div className="flex justify-between items-center w-full gap-12 p-6">
//         <div className=" p-4  rounded-md">
//           <Link href="/">
//             <Image
//               src="/Logo.png"
//               alt="VibeStrings Logo"
//               width={150}
//               height={50}
//               priority
//               style={{ height: "auto", width: "auto" }}
//               className="h-15"
//             />
//           </Link>
//           <div className="flex items-center gap-2 mt-4">
//             <Mail aria-hidden="true" />
//             <p>Enquiry@VibeStrings.com</p>
//           </div>
//           <div className="flex items-center gap-2 mt-2">
//             <MapPin aria-hidden="true" />
//             <p>San Francisco</p>
//           </div>
//         </div>

//         <div className=" p-4  rounded-md">
//           <h3 className="mb-2 font-bold uppercase text-zinc-950">
//             {t.footerPages.title}
//           </h3>
//           <ul>
//             {t.footerPages.links.map((link, i) => (
//               <li key={i} className="hover:underline cursor-pointer mt-4">
//                 {link}
//               </li>
//             ))}
//           </ul>
//         </div>

//         <div className=" p-4  rounded-md">
//           <h3 className="mb-2 font-bold uppercase text-zinc-950">
//             {t.footerProdcats.title}
//           </h3>
//           <ul>
//             {t.footerProdcats.links.map((link, i) => (
//               <li key={i} className="hover:underline cursor-pointer mt-4">
//                 {link}
//               </li>
//             ))}
//           </ul>
//         </div>

//         <div className=" p-4  rounded-md flex flex-col items-center gap-4">
//           <h3 className="font-bold uppercase text-zinc-950">
//             {t.footerSocials.title}
//           </h3>
//           <div className="flex gap-4 text-xl">
//             <Instagram />
//             <Twitter />
//             <Facebook />
//           </div>

//           <LanguageToggle />
//         </div>
//       </div>

//       <div className="text-center py-4 text-gray-600 text-sm">
//         © 2022 Copyright. VibeStrings
//       </div>
//     </footer>
//   );
// }

"use client";

import Link from "next/link";
import { useLanguage } from "../providers/LanguageContext";
import LanguageToggle from "./micro_elements/LanguageToggle";
import { Facebook, Instagram, Mail, MapPin, Twitter } from "lucide-react";
import home from "../../../translations/home";
import Image from "next/image";

export default function Footer() {
  const { language } = useLanguage();
  const t = home[language];

  return (
    <footer className="w-full bg-[#EEEEEE] flex flex-col items-center">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 items-start gap-4 lg:gap-12 w-full p-6 max-w-[1200px]">
        <div className="p-4 rounded-md flex flex-col items-start">
          <Link href="/">
            <Image
              src="/Logo.png"
              alt="VibeStrings Logo"
              width={150}
              height={50}
              priority
              style={{ height: "auto", width: "auto" }}
              className="h-15"
            />
          </Link>
          <div className="flex items-center gap-2 mt-4">
            <Mail aria-hidden="true" />
            <p>Enquiry@VibeStrings.com</p>
          </div>
          <div className="flex items-center gap-2 mt-2">
            <MapPin aria-hidden="true" />
            <p>San Francisco</p>
          </div>
        </div>

        <div className="p-4 rounded-md">
          <h3 className="mb-2 font-bold uppercase text-zinc-950">
            {t.footerPages.title}
          </h3>
          <ul className="text-left">
            {t.footerPages.links.map((link, i) => (
              <li key={i} className="hover:underline cursor-pointer mt-4">
                {link}
              </li>
            ))}
          </ul>
        </div>

        <div className="p-4 rounded-md">
          <h3 className="mb-2 font-bold uppercase text-zinc-950">
            {t.footerProdcats.title}
          </h3>
          <ul className="text-left">
            {t.footerProdcats.links.map((link, i) => (
              <li key={i} className="hover:underline cursor-pointer mt-4">
                {link}
              </li>
            ))}
          </ul>
        </div>

        <div className="p-4 rounded-md flex flex-col items-start gap-4">
          <h3 className="font-bold uppercase text-zinc-950">
            {t.footerSocials.title}
          </h3>
          <div className="flex gap-4 text-xl">
            <Instagram />
            <Twitter />
            <Facebook />
          </div>

          <LanguageToggle />
        </div>
      </div>

      <div className="text-center py-4 text-gray-600 text-sm w-full max-w-[1200px]">
        © 2022 Copyright. VibeStrings
      </div>
    </footer>
  );
}
