"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import Logo from "./Logo";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/committees", label: "Committees" },
  { href: "/call-for-papers", label: "Call for Papers" },
  { href: "/key-dates", label: "Key Dates" },
  { href: "/registration", label: "Registration" },
  { href: "/keynote-plenary", label: "Keynote & Plenary" },
  { href: "/venue", label: "Venue" },
  { href: "/contact", label: "Contact" },
  { href: "/sponsorship", label: "Sponsorship" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <>
      {/* Top info bar */}
      <div className="bg-navy-dark text-teal-accent text-xs py-1.5 px-4 text-center hidden md:block">
        <span className="mr-6">📅 October 2–3, 2027 | PDEU, Gandhinagar, Gujarat, India</span>
        <span className="mr-6">📧 ic6gst@gmail.com</span>
        <a href="https://www.ic6gst.co.in" target="_blank" rel="noopener noreferrer" className="hover:underline">
          🌐 https://www.ic6gst.co.in
        </a>
      </div>

      {/* Main navbar */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200"
            : "bg-white border-b border-gray-100"
        }`}
      >
        <div className="w-full max-w-[1440px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-2 lg:gap-3 xl:gap-4">
            {/* Logo - protected with flex-shrink-0 so tabs never overlap */}
            <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group flex-shrink-0 z-10">
              <div className="relative h-9 sm:h-10 w-auto flex-shrink-0">
                <Logo className="h-9 sm:h-10 w-auto" />
              </div>
              <div className="flex flex-col leading-tight flex-shrink-0">
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <span className="px-2 py-0.5 rounded-md bg-[#0F172A] border border-slate-700/60 font-black text-sm sm:text-base tracking-tight shadow-xs inline-flex items-center gap-0.5 flex-shrink-0">
                    <span className="font-ic text-[#FF9933]">IC</span>
                    <span className="font-6g text-white tracking-wider">6G</span>
                    <span className="font-st text-[#22c55e]">ST</span>
                  </span>
                  <span className="text-navy font-sans font-black text-base sm:text-lg whitespace-nowrap">2027</span>
                </div>
                <span className="text-[10px] sm:text-[11px] text-slate-500 hidden sm:block whitespace-nowrap">
                  PDEU, Gandhinagar
                </span>
              </div>
            </Link>

            {/* Desktop nav - responsive padding & whitespace protection */}
            <nav className="hidden xl:flex items-center gap-0.5 2xl:gap-1 flex-shrink-0">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`nav-link px-1.5 xl:px-2 2xl:px-2.5 py-1.5 rounded-md text-xs xl:text-[12px] 2xl:text-sm font-medium transition-colors whitespace-nowrap ${
                    pathname === link.href
                      ? "text-teal-DEFAULT bg-teal-DEFAULT/10 font-bold"
                      : "text-slate-body hover:text-teal-DEFAULT hover:bg-gray-50"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="https://app.confconnects.com/conference/nbCZz3fX1pFSgGiOY9NZ/mypapers"
                className="ml-1.5 2xl:ml-3 px-3 xl:px-3.5 2xl:px-4 py-2 bg-teal-DEFAULT text-white text-xs 2xl:text-sm font-semibold rounded-full hover:bg-teal-600 transition-all hover:shadow-lg hover:shadow-teal-DEFAULT/30 hover:-translate-y-0.5 whitespace-nowrap flex-shrink-0"
              >
                Submit Paper
              </Link>
            </nav>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="xl:hidden p-2 rounded-lg text-navy hover:bg-gray-100 transition-colors"
              aria-label="Toggle menu"
              id="mobile-menu-toggle"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="xl:hidden bg-white border-t border-gray-100 shadow-xl">
            <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    pathname === link.href
                      ? "text-teal-DEFAULT bg-teal-DEFAULT/10 font-semibold"
                      : "text-slate-body hover:text-teal-DEFAULT hover:bg-gray-50"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="https://app.confconnects.com/conference/nbCZz3fX1pFSgGiOY9NZ/mypapers"
                className="mt-3 px-4 py-3 bg-teal-DEFAULT text-white text-sm font-semibold rounded-lg text-center hover:bg-teal-600 transition-colors"
              >
                Submit Paper →
              </Link>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
