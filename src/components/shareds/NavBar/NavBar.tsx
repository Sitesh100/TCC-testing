"use client";

import Image from "next/image";
import Link from "next/link";
import logoImage from "@/assets/logo/tcclogo.svg";
import { AlignJustify, X, ChevronDown } from "lucide-react";
import { useState } from "react";

const NavBar = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileDropdownOpen, setIsMobileDropdownOpen] = useState(false);

  const services = [
    { name: "Psychological Assessments", href: "/psychological-assessments" },
    { name: "Psychotherapy", href: "/psychotherapy" },
    { name: "Single Session Therapy (SST)", href: "/tcc-sst" },
    { name: "Psychiatric Consultations", href: "/psychiatric-consultations" },
    { name: "Specialized Care Units", href: "/specialized-care-units" },
    { name: "Support Groups", href: "/support-groups" },
    { name: "Training Programs", href: "/training" },
  ];

  return (
    <nav className="absolute top-0 left-0 right-0 z-50 w-full md:px-0 px-4 mx-auto pt-[34px] pb-[30px] md:pt-[64px] md:w-[1260px]">
      <div className="flex items-center justify-between">
        <Image
          src={logoImage}
          alt="Logo"
          className="w-28 md:w-[170px] md:h-[51px]"
        />

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center uppercase gap-10 text-lg relative">
          {/* WRAPPED HERE FOR HOVER FIX */}
          <div
            className="relative"
            onMouseEnter={() => setIsDropdownOpen(true)}
            onMouseLeave={() => setIsDropdownOpen(false)}
          >
            <button className="flex items-center gap-1 text-xl">
              Our Services <ChevronDown size={16} />
            </button>
            {isDropdownOpen && (
              <div
                className="absolute top-10 left-0 bg-white border -mt-3 shadow-lg rounded-md w-72 z-50"
              >
                {services.map((item, idx) => (
                  <Link key={idx} href={item.href}>
                    <span className="block px-4 py-2 hover:bg-gray-100 cursor-pointer border-b last:border-none">
                      {item.name}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
          <Link href="/organizational">Organizational</Link>
          <Link href="/therapists">Therapists</Link>
        </div>

        {/* Call to Action + Mobile Toggle */}
        <div className="flex items-center justify-center gap-4">
        <Link href="/book-session">
          <button className="uppercase cursor-pointer px-4 py-2 font-semibold text-black bg-[#FFD400] rounded-sm md:text-lg text-sm">
            Book a session
          </button></Link>
          <div className="md:hidden">
            {isMobileMenuOpen ? (
              <X size={30} onClick={() => setIsMobileMenuOpen(false)} />
            ) : (
              <AlignJustify size={30} onClick={() => setIsMobileMenuOpen(true)} />
            )}
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden mt-4 bg-white rounded-md shadow-lg p-4 space-y-3">
          <div>
            <button
              onClick={() => setIsMobileDropdownOpen(!isMobileDropdownOpen)}
              className="flex items-center gap-1 w-full justify-between font-semibold"
            >
              Our Services <ChevronDown size={16} />
            </button>
            {isMobileDropdownOpen && (
              <div className="mt-2 ml-4 space-y-2">
                {services.map((item, idx) => (
                  <Link key={idx} href={item.href} onClick={() => setIsMobileMenuOpen(false)}>
                    <span className="block text-sm hover:underline">
                      {item.name}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
          <Link href="/organizational" onClick={() => setIsMobileMenuOpen(false)}>
            <span className="block font-semibold">Organizational</span>
          </Link>
          <Link href="/therapists" onClick={() => setIsMobileMenuOpen(false)}>
            <span className="block font-semibold">Therapists</span>
          </Link>
        </div>
      )}
    </nav>
  );
};

export default NavBar;
