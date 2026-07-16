import React from "react";
import { translations } from "../data";
import { Language, PageId } from "../types";
import { Heart, Compass, MapPin, Phone, Mail } from "lucide-react";

interface FooterProps {
  lang: Language;
  onPageChange: (page: PageId) => void;
}

export default function Footer({ lang, onPageChange }: FooterProps) {
  const t = translations[lang];

  return (
    <footer className="bg-[#f6edda] border-t border-[#d0c6ab] text-gray-700 py-12 px-6 md:px-16 mt-20" dir={lang === "ar" ? "rtl" : "ltr"}>
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Brand details */}
        <div className="space-y-4 text-right md:col-span-1.5">
          <div className="flex items-center gap-2 justify-end">
            <span className="w-8 h-8 rounded-full bg-[#ffd700] flex items-center justify-center text-sm shadow">
              🎯
            </span>
            <span className="font-extrabold text-[#705d00] font-display text-lg">
              {t.title}
            </span>
          </div>
          <p className="text-xs text-gray-500 leading-relaxed">
            {t.heroDesc.substring(0, 150)}...
          </p>
          <p className="text-xs font-bold text-gray-400">
            © 2026 {t.title}. All Rights Reserved.
          </p>
        </div>

        {/* Quick Links */}
        <div className="space-y-3 text-right">
          <h4 className="font-extrabold text-[#705d00] text-sm font-display">{t.quickLinks}</h4>
          <ul className="space-y-2 text-xs">
            <li>
              <button onClick={() => onPageChange("home")} className="hover:text-[#705d00] transition-colors">
                {t.home}
              </button>
            </li>
            <li>
              <button onClick={() => onPageChange("attractions")} className="hover:text-[#705d00] transition-colors">
                {t.attractions}
              </button>
            </li>
            <li>
              <button onClick={() => onPageChange("cafe")} className="hover:text-[#705d00] transition-colors">
                {t.cafeMenu}
              </button>
            </li>
            <li>
              <button onClick={() => onPageChange("contact")} className="hover:text-[#705d00] transition-colors">
                {t.contactUs}
              </button>
            </li>
          </ul>
        </div>

        {/* Support & Rules */}
        <div className="space-y-3 text-right">
          <h4 className="font-extrabold text-[#705d00] text-sm font-display">{t.support}</h4>
          <ul className="space-y-2 text-xs text-gray-600">
            <li>
              <a href="#safety-rules" className="hover:text-[#705d00] transition-colors">
                {t.safetyRules}
              </a>
            </li>
            <li>
              <a href="#privacy" className="hover:text-[#705d00] transition-colors">
                {t.privacyPolicy}
              </a>
            </li>
            <li>
              <a href="#terms" className="hover:text-[#705d00] transition-colors">
                {t.termsOfService}
              </a>
            </li>
          </ul>
        </div>

        {/* Contact direct */}
        <div className="space-y-3 text-right">
          <h4 className="font-extrabold text-[#705d00] text-sm font-display">{t.contactUs}</h4>
          <ul className="space-y-2 text-xs text-gray-600">
            <li className="flex items-center gap-2 justify-end">
              <span>{t.locationValue}</span>
              <MapPin className="w-4 h-4 text-[#705d00] shrink-0" />
            </li>
            <li className="flex items-center gap-2 justify-end">
              <a href="tel:+21625980622" className="hover:underline font-bold text-[#0061a7]">
                {t.phoneValue}
              </a>
              <Phone className="w-4 h-4 text-[#705d00] shrink-0" />
            </li>
            <li className="flex items-center gap-2 justify-end">
              <span>contact@zaghouankidspark.com</span>
              <Mail className="w-4 h-4 text-[#705d00] shrink-0" />
            </li>
          </ul>
        </div>

      </div>

      {/* Love badge */}
      <div className="border-t border-[#d0c6ab]/40 mt-8 pt-6 text-center text-xs text-gray-400 flex items-center justify-center gap-1.5">
        <span>Made with</span>
        <Heart className="w-3.5 h-3.5 text-red-500 fill-current" />
        <span>for families in Tunisia</span>
      </div>
    </footer>
  );
}
