
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  Menu,
  X,
  ArrowUpRight,
  ChevronRight,
} from "lucide-react";

const navigation = [
  { name: "Home", href: "/#home" },
  { name: "Our Programs", href: "/#programs" },
  { name: "Explore Domains", href: "/#technology-domains" },
  { name: "Audience", href: "/#who-we-serve" },
  { name: "About Us", href: "/#about-us" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#101B2D]/95 backdrop-blur-xl">
      <nav
        className="relative mx-auto flex h-[68px] max-w-7xl items-center justify-between px-5 sm:px-6 lg:h-[80px] lg:px-6"
        aria-label="Main navigation"
      >
        {/* Brand Logo */}
        <Link
          href="/#home"
          onClick={closeMenu}
          aria-label="Skills Bridge Labs Home"
          className="flex shrink-0 items-center"
        >
          <Image
            src="/logo2.png"
            alt="Skills Bridge Labs"
            width={180}
            height={150}
            priority
            className="h-[60px] w-auto max-w-[125px] object-contain sm:h-[70px] sm:max-w-[140px] lg:h-[75px] lg:max-w-[150px]"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-5 xl:flex 2xl:gap-8">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="whitespace-nowrap text-[13.5px] text-slate-300 transition-colors duration-200 hover:text-[#38BDF8] hover:underline"
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <Link
          href="/request-a-workshop"
          className="hidden shrink-0 items-center gap-2 rounded-lg bg-[#F59E0B] px-4 py-2.5 text-[13.5px] text-[#101B2D] shadow-amber-500/10 transition-all duration-300 hover:bg-[#FBBF24] xl:inline-flex"
        >
          Request a Workshop
        </Link>

        {/* Mobile / Tablet Menu Button */}
        <button
          type="button"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsOpen((previous) => !previous)}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#17263B] text-white transition-colors hover:border-[#38BDF8]/40 hover:text-[#38BDF8] xl:hidden"
        >
          {isOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

        {/* Mobile / Tablet Navigation Overlay */}
        <div
          id="mobile-navigation"
          aria-hidden={!isOpen}
          className={`absolute left-0 top-full z-50 w-full overflow-hidden border-b border-white/[0.08] bg-[#101B2D] shadow-2xl shadow-black/30 transition-all duration-300 ease-in-out xl:hidden ${
            isOpen
              ? "visible max-h-[480px] opacity-100"
              : "invisible max-h-0 opacity-0"
          }`}
        >
          <div className="mx-auto max-w-7xl px-5 pb-6 pt-3 sm:px-8">
            <div className="flex flex-col">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  tabIndex={isOpen ? 0 : -1}
                  onClick={closeMenu}
                  className="flex items-center justify-between border-b border-white/[0.06] py-3.5 text-[12px] text-slate-300 transition-colors hover:text-[#38BDF8] hover:underline"
                >
                  {item.name}
                  <ChevronRight size={17} className="text-slate-500" />
                </Link>
              ))}
            </div>

            {/* Mobile CTA */}
            <Link
              href="/request-a-workshop"
              tabIndex={isOpen ? 0 : -1}
              onClick={closeMenu}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-[#F59E0B] px-5 py-3 text-[13.5px] text-[#101B2D] transition-colors hover:bg-[#FBBF24]"
            >
              Request a Workshop
              <ArrowUpRight size={16} />
            </Link>

            {/* Partnership CTA */}
            <Link
              href="/partner-with-us"
              tabIndex={isOpen ? 0 : -1}
              onClick={closeMenu}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-white/10 px-5 py-3 text-[13.5px] text-slate-200 transition-colors hover:border-sky-400/40 hover:text-sky-300"
            >
              Partner With Us
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
