import React, { useState } from "react";
import { translations, attractions } from "../data";
import { Language, Attraction } from "../types";
import { ShieldAlert, Compass, Eye, Heart, X, Sparkles, Check } from "lucide-react";

interface AttractionsListProps {
  lang: Language;
}

export default function AttractionsList({ lang }: AttractionsListProps) {
  const t = translations[lang];
  const [selectedAttraction, setSelectedAttraction] = useState<Attraction | null>(null);

  return (
    <div className="space-y-12 animate-in fade-in duration-300">
      
      {/* Intro Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3" dir={lang === "ar" ? "rtl" : "ltr"}>
        <h2 className="text-3xl md:text-4xl font-extrabold font-display text-[#705d00]">
          {t.ourZones}
        </h2>
        <p className="text-gray-500 text-sm md:text-base">
          {t.ourZonesDesc}
        </p>
      </div>

      {/* Bento Grid layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[260px]" dir={lang === "ar" ? "rtl" : "ltr"}>
        
        {attractions.map((att) => (
          <div
            id={`attraction-card-${att.id}`}
            key={att.id}
            onClick={() => setSelectedAttraction(att)}
            className={`group relative overflow-hidden rounded-2xl bg-white shadow-sm hover:shadow-xl transition-all duration-300 border border-[#d0c6ab]/50 cursor-pointer flex flex-col justify-end p-6 ${att.colSpan || "md:col-span-6"} ${att.rowSpan || "md:row-span-1"}`}
          >
            {/* Background image */}
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110 z-0"
              style={{ backgroundImage: `url('${att.image}')` }}
            ></div>
            
            {/* Dark overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent group-hover:via-black/35 transition-all z-10"></div>
            
            {/* Floating tag if any */}
            {att.tag && (
              <span className="absolute top-4 right-4 bg-[#ffd700] text-[#705e00] font-bold text-xs px-2.5 py-1 rounded-full z-20 flex items-center gap-1 shadow">
                <Sparkles className="w-3.5 h-3.5" />
                {att.tag[lang]}
              </span>
            )}

            {/* Quick action button hover */}
            <span className="absolute top-4 left-4 bg-white/20 backdrop-blur-sm text-white hover:bg-white hover:text-[#705d00] transition-all p-2 rounded-xl z-20 opacity-0 group-hover:opacity-100 hidden md:block">
              <Eye className="w-5 h-5" />
            </span>

            {/* Content text */}
            <div className="relative z-20 text-right text-white space-y-1.5">
              <h3 className="text-lg md:text-xl lg:text-2xl font-bold font-display leading-tight group-hover:text-[#ffd700] transition-colors">
                {att.title[lang]}
              </h3>
              <p className="text-white/80 text-xs md:text-sm line-clamp-2 font-light leading-relaxed">
                {att.description[lang]}
              </p>
            </div>
          </div>
        ))}

      </div>

      {/* Safety Priorities strip (Screenshot 3 style) */}
      <section className="bg-white rounded-3xl p-8 border border-[#d0c6ab]/60 shadow-sm" dir={lang === "ar" ? "rtl" : "ltr"}>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          {/* Details list */}
          <div className="space-y-6 text-right order-2 md:order-1">
            <h3 className="text-2xl md:text-3xl font-extrabold font-display text-gray-900 leading-tight">
              {t.safetyPriority.split("هي")[0]} هي <span className="text-red-600">{t.safetyPriority.split("هي")[1] || t.safetyFirst}</span>
            </h3>

            <ul className="space-y-5">
              <li className="flex gap-4 items-start">
                <div className="bg-[#ffceca] text-red-600 p-3 rounded-xl shadow-sm shrink-0">
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="font-bold text-gray-900 text-sm md:text-base">{t.dailySanitization}</h5>
                  <p className="text-gray-500 text-xs md:text-sm mt-1 leading-relaxed">{t.dailySanitizationDesc}</p>
                </div>
              </li>
              
              <li className="flex gap-4 items-start">
                <div className="bg-[#0897ff]/10 text-[#0061a7] p-3 rounded-xl shadow-sm shrink-0">
                  <Eye className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="font-bold text-gray-900 text-sm md:text-base">{t.continuousSupervision}</h5>
                  <p className="text-gray-500 text-xs md:text-sm mt-1 leading-relaxed">{t.continuousSupervisionDesc}</p>
                </div>
              </li>

              <li className="flex gap-4 items-start">
                <div className="bg-[#f6edda] text-[#705d00] p-3 rounded-xl shadow-sm shrink-0">
                  <Compass className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="font-bold text-gray-900 text-sm md:text-base">{t.certifiedEquipment}</h5>
                  <p className="text-gray-500 text-xs md:text-sm mt-1 leading-relaxed">{t.certifiedEquipmentDesc}</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Visual card */}
          <div className="order-1 md:order-2 relative max-w-sm mx-auto">
            <div className="aspect-square rounded-full border-[12px] border-white overflow-hidden shadow-2xl -rotate-3 bg-gray-100">
              <img 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDsaLHcHiyxIEbEO9YUiz58uyTrh400udSc_FMzcCeUuMCztsXkvtyzTyq-k3zQLIoOSy5tx3V8EA2gnGiwn_GWjV_jUMjK5nTldmJkAkTKPoRsUv5ptezT-Za_xIOXKQ6mKge0CV-5M8tc3BJLrAsKbbL1mi2n-qDsDtlClRE9UyZN6kgQvw-MWuPMiceiFk7hALi0LrF3Q1tmIfH3CWUbgdpUSc9BzRHKEgCGrJdFWH6Ht1OSN714fJHEqAYF8g2MA1kxQbGBp1Oc" 
                alt="Friendly kids park staff high-fiving child"
              />
            </div>
            
            {/* Interactive certified badge overlay */}
            <div className="absolute -bottom-4 -right-4 bg-[#ffd700] p-4 rounded-2xl shadow-xl border-4 border-white max-w-[170px] rotate-6 text-center">
              <p className="font-bold text-[#705e00] text-xs md:text-sm leading-snug">
                {t.certifiedBadge}
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Expanded attraction viewer Modal */}
      {selectedAttraction && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#fff9ef] rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden border border-[#d0c6ab] animate-in zoom-in-95 duration-150">
            <div className="relative h-64 md:h-80 w-full bg-gray-100">
              <img 
                className="w-full h-full object-cover" 
                src={selectedAttraction.image} 
                alt={selectedAttraction.title[lang]} 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#fff9ef] to-transparent"></div>
              <button
                id="btn-close-attraction-modal"
                onClick={() => setSelectedAttraction(null)}
                className="absolute top-4 right-4 bg-white/80 hover:bg-white text-gray-800 p-2 rounded-full shadow-md transition-all active:scale-90"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 md:p-8 space-y-4 text-right" dir={lang === "ar" ? "rtl" : "ltr"}>
              <h3 className="text-2xl md:text-3xl font-extrabold font-display text-[#705d00]">
                {selectedAttraction.title[lang]}
              </h3>
              
              <p className="text-gray-700 text-sm md:text-base leading-relaxed text-justify">
                {selectedAttraction.description[lang]}
              </p>

              <div className="border-t border-[#d0c6ab]/40 pt-4 flex flex-wrap gap-4 justify-end text-xs font-semibold text-gray-500">
                <span className="flex items-center gap-1 bg-[#f6edda] text-[#705d00] px-3 py-1.5 rounded-lg border border-[#d0c6ab]">
                  <Check className="w-4 h-4" />
                  {lang === "ar" ? "إشراف أمني كامل" : "Full Security Supervision"}
                </span>
                <span className="flex items-center gap-1 bg-[#f6edda] text-[#705d00] px-3 py-1.5 rounded-lg border border-[#d0c6ab]">
                  <Check className="w-4 h-4" />
                  {lang === "ar" ? "تعقيم يومي مستمر" : "Daily Sanitized"}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
