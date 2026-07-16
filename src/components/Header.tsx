import React, { useState } from "react";
import { translations } from "../data";
import { Language, PageId } from "../types";
import { Menu, X, Ticket, Globe, Heart } from "lucide-react";

interface HeaderProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  currentPage: PageId;
  onPageChange: (page: PageId) => void;
  onOpenBooking: () => void;
}

export default function Header({
  lang,
  onLanguageChange,
  currentPage,
  onPageChange,
  onOpenBooking,
}: HeaderProps) {
  const t = translations[lang];
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks: { id: PageId; label: string }[] = [
    { id: "home", label: t.home },
    { id: "attractions", label: t.attractions },
    { id: "cafe", label: t.cafeMenu },
    { id: "contact", label: t.contactUs },
  ];

  return (
    <nav className="sticky top-0 z-40 bg-[#fff9ef]/95 backdrop-blur-md border-b border-[#d0c6ab]/50 shadow-sm transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Booking CTA & Language Row (Left on LTR, Right on RTL) */}
          <div className="flex items-center gap-3">
            {/* "Book Now" CTA Button */}
            <button
              id="header-booking-btn"
              onClick={onOpenBooking}
              className="bg-[#705d00] hover:bg-[#544600] text-white font-extrabold px-4.5 py-2.5 rounded-xl text-xs md:text-sm shadow transition-all active:scale-95 flex items-center gap-1.5 hover:shadow-md"
            >
              <Ticket className="w-4 h-4 text-white" />
              <span>{t.bookNow}</span>
            </button>

            {/* Language dropdown / buttons */}
            <div className="flex items-center gap-1 bg-[#f6edda] p-1 rounded-xl border border-[#d0c6ab]">
              {(["ar", "fr", "en"] as const).map((l) => {
                const isActive = lang === l;
                return (
                  <button
                    id={`lang-btn-${l}`}
                    key={l}
                    onClick={() => onLanguageChange(l)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                      isActive
                        ? "bg-[#705d00] text-white shadow-sm"
                        : "text-gray-600 hover:bg-[#eae2cf]/50"
                    }`}
                  >
                    {l.toUpperCase()}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Nav Links (Desktop) */}
          <div className="hidden md:flex items-center gap-6" dir={lang === "ar" ? "rtl" : "ltr"}>
            {navLinks.map((link) => {
              const isActive = currentPage === link.id;
              return (
                <button
                  id={`nav-link-${link.id}`}
                  key={link.id}
                  onClick={() => onPageChange(link.id)}
                  className={`relative font-extrabold text-sm transition-colors py-2 ${
                    isActive
                      ? "text-[#705d00]"
                      : "text-gray-600 hover:text-[#705d00]"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#705d00] rounded-full"></span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Logo Brand */}
          <div 
            onClick={() => onPageChange("home")}
            className="flex items-center gap-2.5 cursor-pointer hover:opacity-90 transition-opacity"
            dir={lang === "ar" ? "rtl" : "ltr"}
          >
            {/* Playful color circle with logo initials */}
            <div className="w-10 h-10 rounded-full bg-[#ffd700] flex items-center justify-center text-[#705e00] font-extrabold shadow border border-[#705e00]/20 text-lg">
              🎯
            </div>
            <div className="text-right">
              <span className="font-black text-base md:text-lg text-[#705d00] tracking-tight block leading-none font-display">
                {t.title}
              </span>
              <span className="text-[10px] md:text-xs font-semibold text-gray-500 block leading-none mt-1">
                {t.tagline}
              </span>
            </div>
          </div>

          {/* Mobile hamburger menu toggle */}
          <button
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-gray-700 hover:text-[#705d00] p-1 ml-2"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

        </div>
      </div>

      {/* Mobile Slide-down navigation menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#fff9ef] border-b border-[#d0c6ab]/50 py-4 px-6 space-y-3 animate-in slide-in-from-top-4 duration-200" dir={lang === "ar" ? "rtl" : "ltr"}>
          {navLinks.map((link) => {
            const isActive = currentPage === link.id;
            return (
              <button
                id={`mobile-nav-link-${link.id}`}
                key={link.id}
                onClick={() => {
                  onPageChange(link.id);
                  setMobileMenuOpen(false);
                }}
                className={`block w-full text-right py-2 px-3 rounded-lg font-bold text-sm ${
                  isActive
                    ? "bg-[#f6edda] text-[#705d00]"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </div>
      )}
    </nav>
  );
}
