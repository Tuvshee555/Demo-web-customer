/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import { SheetRight } from "./SheetRight";
import { Email } from "./Email";
import { AddLocation } from "./AddLocation";

export const Header = () => {
  return (
    <header className="w-full h-[68px] py-2 px-4 md:px-10 flex items-center justify-between bg-[#404040]">
      {/* Logo */}
      <Link href="/" className="flex items-center">
        <img
          src="/order.png"
          className="w-[28px] h-[24px] md:w-[32px] md:h-[28px] object-contain"
        />
        <div className="ml-2 leading-tight">
          <h1 className="text-[16px] md:text-[18px] font-semibold">NomNom</h1>
          <p className="text-[11px] md:text-[12px] font-medium text-[#71717a]">
            Swift delivery
          </p>
        </div>
      </Link>

      {/* Right side */}
      <div className="flex gap-2 sm:gap-4 items-center">
        <AddLocation />
        <SheetRight />
        <Email />
      </div>
    </header>
  );
};
