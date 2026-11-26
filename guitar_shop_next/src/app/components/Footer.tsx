"use client";

import Link from "next/link";
import { useLanguage } from "../providers/LanguageContext";
import LanguageToggle from "./micro_elements/LanguageToggle";
import { Facebook, Instagram, Mail, MapPin, Twitter } from "lucide-react";
import home from "../../../translations/home";
import Image from "next/image";

// Store and Collections live on the home page; Support opens an email
const pageLinks = ["/", "/#brands", "mailto:Enquiry@VibeStrings.com"];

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
          <address className="not-italic">
            <a
              href="mailto:Enquiry@VibeStrings.com"
              className="flex items-center gap-2 mt-4 hover:underline"
            >
              <Mail aria-hidden="true" />
              Enquiry@VibeStrings.com
            </a>
            <p className="flex items-center gap-2 mt-2">
              <MapPin aria-hidden="true" />
              San Francisco
            </p>
          </address>
        </div>

        <div className="p-4 rounded-md">
          <h3 className="mb-2 font-bold uppercase text-zinc-950">
            {t.footerPages.title}
          </h3>
          <ul className="text-left">
            {t.footerPages.links.map((link, i) => (
              <li key={i} className="mt-4">
                <a href={pageLinks[i]} className="hover:underline">
                  {link}
                </a>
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
              <li key={i} className="mt-4">
                {link}
              </li>
            ))}
          </ul>
        </div>

        <div className="p-4 rounded-md flex flex-col items-start gap-4">
          <h3 className="font-bold uppercase text-zinc-950">
            {t.footerSocials.title}
          </h3>
          <div className="flex gap-4 text-xl" aria-hidden="true">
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
