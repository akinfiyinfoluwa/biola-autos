"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { BsInstagram, BsTiktok, BsTwitter } from "react-icons/bs";
import { RiMenu3Line } from "react-icons/ri";
import badge from "@/app/badge.jpg";

const socialLinks = [
  { label: "Twitter", href: "https://twitter.com/", Icon: BsTwitter },
  { label: "Instagram", href: "https://www.instagram.com/", Icon: BsInstagram },
  { label: "TikTok", href: "https://www.tiktok.com/", Icon: BsTiktok },
];

const Navbar = () => {
  const [isDropdownShown, setIsDropdownShown] = useState(false);

  const closeMenu = () => setIsDropdownShown(false);
  const navigation = (
    <>
      <Link href="/#about" onClick={closeMenu} className="transition hover:text-red-400">
        About
      </Link>
      <Link href="/#contact" onClick={closeMenu} className="transition hover:text-red-400">
        Contact
      </Link>
    </>
  );
  const socials = socialLinks.map(({ label, href, Icon }) => (
    <a
      key={label}
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      title={label}
      onClick={closeMenu}
      className="text-slate-300 transition hover:text-red-400"
    >
      <Icon aria-hidden="true" size={20} />
    </a>
  ));

  return (
    <nav className="absolute left-0 right-0 top-0 z-30 w-full border-b border-white/10 bg-black/50 px-4 py-4 backdrop-blur-md md:px-8">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between">
        <Link href="/" aria-label="Biola Autos home" className="relative block h-12 w-28 overflow-hidden">
          <Image
            src={badge}
            alt="Biola Autos"
            fill
            priority
            sizes="112px"
            className="object-cover"
          />
        </Link>

        <div className="hidden items-center gap-8 text-sm font-medium text-slate-200 md:flex">
          {navigation}
          <div className="flex items-center gap-4 border-l border-white/15 pl-6">
            {socials}
          </div>
        </div>

        <button
          type="button"
          aria-label={isDropdownShown ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isDropdownShown}
          onClick={() => setIsDropdownShown((shown) => !shown)}
          className="text-white md:hidden"
        >
          <RiMenu3Line aria-hidden="true" size={24} />
        </button>

        {isDropdownShown && (
          <div className="absolute right-4 top-[calc(100%+0.5rem)] flex min-w-56 flex-col gap-5 rounded-xl border border-white/10 bg-zinc-950 p-5 text-slate-200 shadow-xl md:hidden">
            {navigation}
            <div className="flex items-center gap-5 border-t border-white/10 pt-4">
              {socials}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
