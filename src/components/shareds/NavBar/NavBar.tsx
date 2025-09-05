"use client";
import Image from "next/image";
import Link from "next/link";
import logoImage from "@/assets/logo/tcclogo.svg";
// import { AlignJustify, X, ChevronDown, ChevronLeft } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
// import { menulist } from "@/constants/manu";

const NavBar = () => {
  // const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  // const [isMobileDropdownOpen, setIsMobileDropdownOpen] = useState(false);
  const [isDesktopDropdownOpen, setIsDesktopDropdownOpen] = useState(false)

  // const handleMobileMenuClose = () => {
  //   setIsMobileMenuOpen(false)
  //   setIsMobileDropdownOpen(false)
  // }

  const handleDesktopDropdownClose = () => {
    setIsDesktopDropdownOpen(false)
  }
  
  // const handleManuClose = () => {
  //   setIsMobileMenuOpen(false);
  //   setIsMobileDropdownOpen(false);
  // }

  // New function to handle desktop dropdown item clicks
  // const handleDesktopDropdownItemClick = () => {
  //   setIsDesktopDropdownOpen(false);
  // }

  return (
    <>
      {isDesktopDropdownOpen && (
        <div
          className="fixed inset-0 backdrop-blur z-40 hidden md:block"
          onClick={handleDesktopDropdownClose}
        />
      )}

      {/* {isMobileMenuOpen && (
        <div className="fixed inset-0 backdrop-blur z-40 md:hidden" onClick={handleMobileMenuClose} />
      )} */}

      <nav className="absolute top-0 left-0 right-0 z-50 w-full md:px-0 px-4 mx-auto pt-[34px] pb-[30px] md:pt-[64px] lg:max-w-[1260px]">
        <div className="flex items-center justify-between">
          <Link href="/">
            <Image
              src={logoImage}
              alt="Logo"
              priority={true}
              className="w-[90.48px] h-[30px] flex-shrink-0 aspect-[90.48/30] md:w-[170px] md:h-[51px]"
            /></Link>

          {/* <ul className="hidden lg:flex items-center uppercase gap-10 text-lg relative">
            <li className="relative"
              onMouseEnter={() => setIsDesktopDropdownOpen(true)}
              onMouseLeave={() => setIsDesktopDropdownOpen(false)}
            >
              <button className="flex items-center gap-1 text-base font-semibold uppercase">
                Our Services <ChevronDown size={16} />
              </button>
              <ul className={`absolute top-10 left-0 bg-white border overflow-hidden border-black shadow-lg rounded-[8px] w-[216px] z-50 transition-all duration-200 ${
                isDesktopDropdownOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
              }`}>
                {menulist.map((item, idx) => (
                  <li
                    key={idx}
                    className="text-base capitalize block border-b border-black last:border-none hover:bg-gray-100 cursor-pointer font-semibold py-5 px-[18px]"
                  >
                    <Link href={item.href} onClick={handleDesktopDropdownItemClick}>
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>

            <li>
              <Link className="text-base font-semibold uppercase" href="/organizational">
                Organizational
              </Link>
            </li>
            <li>
              <Link className="text-base font-semibold uppercase" href="/therapists">
                Therapists
              </Link>
            </li>
          </ul> */}

          {/* Call to Action + Mobile Toggle */}
          <div className="flex items-center justify-center gap-4">
            <Link href="/confirm-book">
              <Button className=" text-black uppercase bg-[#FFD400] px-5  md:px-9 md:py-6 py-4 hover:bg-[#FFD400] rounded-[8px]  text-xs md:text-xl font-semibold">
                Book a Session
              </Button>
            </Link>
            {/* <div className="lg:hidden">
              {isMobileMenuOpen ? (
                <X size={30} onClick={handleManuClose} />
              ) : (
                <AlignJustify size={30} onClick={() => setIsMobileMenuOpen(true)} />
              )}
            </div> */}
          </div>
        </div>

        {/* Mobile Menu */}
        {/* {isMobileMenuOpen && (
          <ul className="md:hidden text-right max-w-full w-[150px] mt-4 ml-auto bg-white border border-black rounded-[8px] ">
            <li className="border-b border-black ">
              <button
                onClick={() => setIsMobileDropdownOpen(!isMobileDropdownOpen)}
                className="flex items-center gap-1 w-full justify-between text-sm uppercase  p-3 font-semibold"
              >
                <ChevronLeft />   <span className="shrink-0">Our Services</span>
              </button>
              {isMobileDropdownOpen && (
                <ul className=" absolute text-left bg-white rounded-[8px] border border-black right-[165px] ml-2 w-[140px]">
                  {menulist.map((item, idx) => (
                    <li key={idx} className="block p-3 text-sm font-semibold hover:underline border-b border-black last:border-0" >
                      <Link href={item.href} onClick={handleMobileMenuClose}>
                        <span >
                          {item.name}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
            <li className=" text-sm uppercase  px-3 py-4 font-semibold border-b border-black">
              <Link href="/organizational" onClick={handleMobileMenuClose}>
                <span className="block font-semibold">Organizational</span>
              </Link>
            </li>
            <li className="text-sm uppercase  px-3 py-4 font-semibold">
              <Link href="/therapists" onClick={handleMobileMenuClose}>
                <span className="block font-semibold">Therapists</span>
              </Link>
            </li>
          </ul>
        )} */}
      </nav>
    </>
  );
};

export default NavBar;