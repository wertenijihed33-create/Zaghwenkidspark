import React, { useState, useEffect } from "react";
import { translations } from "../data";
import { Language, PageId } from "../types";
import { Sparkles, Compass, Coffee, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

interface HeroProps {
  lang: Language;
  onPageChange: (page: PageId) => void;
  currentPage: PageId;
  onOpenBooking: () => void;
}

export default function Hero({ lang, onPageChange, currentPage, onOpenBooking }: HeroProps) {
  const t = translations[lang];
  const [animationStep, setAnimationStep] = useState<"intro" | "hero">("intro");

  useEffect(() => {
    if (currentPage !== "home") {
      setAnimationStep("hero");
      return;
    }
    setAnimationStep("intro");
    const timer = setTimeout(() => {
      setAnimationStep("hero");
    }, 2500);
    return () => clearTimeout(timer);
  }, [currentPage]);

  if (currentPage === "cafe") {
    return (
      <section className="relative w-full min-h-[350px] md:min-h-[420px] flex items-center justify-center overflow-hidden bg-white">
        {/* Background image */}
        <div 
          className="absolute inset-0 bg-cover bg-center z-0 filter brightness-95"
          style={{
            backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuAjT4_5PZFoKo62gwASbmvEobzsbywE_-QrB-qizZUi7qZoTmTQJfbygvYMIhngftizr5gtBX4fpgjrbXy1NDns_XiIiSJxPf18YRbbqaBrdIeUQZMS9oKZ3rCUusmGB5X0Hk5BR5oAfHcdxRJ-vM26P6VHNNYrU8UZncIF13Tq3Ut4RBG-LhSHKshEc42ZLO2ZGrVs0X5DNn7YCpXtxOAx6eqHJzEHY7gCG9PcyHt43aNHPN7--syn4G-soCIMVlaAlCsOqewcp_J_')`,
          }}
        ></div>
        {/* Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#fff9ef] via-transparent to-black/30 z-10"></div>
        
        {/* Content */}
        <div className="relative z-20 text-center px-4 max-w-3xl space-y-5">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#705d00] drop-shadow-lg font-display">
            {t.parentsCorner}
          </h1>
        </div>
      </section>
    );
  }

  // INTRO ANIMATION STEP (Website name displays with tracking/fade-in, and small center preview of the new image)
  if (animationStep === "intro") {
    return (
      <section className="relative w-full min-h-[75vh] md:min-h-[80vh] flex items-center justify-center overflow-hidden bg-[#fff9ef] py-12 px-6">
        {/* Decorative Blur Background Circles */}
        <div className="absolute -top-12 -right-12 w-80 h-80 bg-[#ffd700] opacity-10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-16 -left-16 w-80 h-80 bg-[#0897ff] opacity-10 rounded-full blur-3xl"></div>

        <div className="relative flex flex-col items-center justify-center max-w-3xl w-full z-10 text-center">
          {/* Expanding Preview Container */}
          <motion.div
            layoutId="hero-bg-container"
            className="relative w-[300px] h-[200px] sm:w-[450px] sm:h-[280px] rounded-[36px] overflow-hidden shadow-2xl border-4 border-white flex items-center justify-center bg-gray-200"
            transition={{ duration: 1.4, ease: [0.25, 1, 0.5, 1] }}
          >
            <img
              src="/src/assets/images/realistic_kids_park_hero_1782583340511.jpg"
              alt="Zaghouan Kids Park"
              className="absolute inset-0 w-full h-full object-cover filter brightness-[0.65]"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/30"></div>

            {/* Title with tracking and scale animation */}
            <div className="relative z-20 space-y-3 px-4">
              <motion.h1
                initial={{ opacity: 0, letterSpacing: "12px", scale: 0.95 }}
                animate={{ opacity: 1, letterSpacing: "2px", scale: 1 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="text-2xl sm:text-4xl font-black text-white uppercase font-display select-none"
              >
                Zaghouan Kids Park
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, delay: 0.6 }}
                className="text-[#ffd700] text-sm sm:text-base font-bold font-display tracking-wider"
              >
                {lang === "ar" ? "حديقة أطفال زغوان" : "Parc d'Attractions pour Enfants"}
              </motion.p>
            </div>
          </motion.div>
        </div>
      </section>
    );
  }

  // FULL HERO STEP (New realistic park image expands gracefully to full-screen background overlay)
  return (
    <section className="relative w-full min-h-[75vh] md:min-h-[85vh] flex items-center justify-center overflow-hidden py-16 px-6 md:px-16 bg-[#fff9ef]">
      
      {/* Expanded Background Image Container with layoutId transition */}
      <motion.div
        layoutId="hero-bg-container"
        className="absolute inset-0 w-full h-full z-0 overflow-hidden"
        transition={{ duration: 1.4, ease: [0.25, 1, 0.5, 1] }}
      >
        <img
          src="/src/assets/images/realistic_kids_park_hero_1782583340511.jpg"
          alt="Zaghouan Kids Park"
          className="absolute inset-0 w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        {/* Semi-transparent dark overlay for high readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-black/45"></div>
      </motion.div>

      {/* Hero Overlaid Content with beautiful layout and motion entrance */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.4 }}
        className="relative z-10 max-w-4xl mx-auto text-center text-white flex flex-col items-center gap-6"
        dir={lang === "ar" ? "rtl" : "ltr"}
      >
        {/* Sub-badge indicating ideal family destination */}
        <div className="inline-flex items-center gap-2 bg-[#ffd700]/20 text-[#ffd700] border border-[#ffd700]/30 px-4 py-2 rounded-full font-bold text-xs md:text-sm shadow-md backdrop-blur-sm hover:bg-[#ffd700]/30 transition-colors">
          <Compass className="w-4 h-4 animate-spin-slow text-[#ffd700]" />
          <span>{t.idealPlace.split("–")[0]}</span>
        </div>

        {/* Headline details */}
        <div className="space-y-3">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black leading-tight font-display tracking-tight text-white drop-shadow-md">
            {t.heroTitle}
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-[#ffd700] font-bold font-display leading-relaxed">
            {t.heroSubtitle}
          </p>
        </div>

        {/* Descriptive details */}
        <p className="text-gray-200 text-sm md:text-base leading-relaxed max-w-2xl mx-auto text-center drop-shadow-sm font-light">
          {t.heroDesc}
        </p>

        {/* Buttons / Controls grid */}
        <div className="flex flex-wrap gap-4 justify-center pt-2">
          <button
            id="btn-hero-explore"
            onClick={() => onPageChange("attractions")}
            className="bg-[#ffd700] text-[#705e00] font-extrabold px-8 py-4 rounded-xl text-sm md:text-base shadow-lg active:translate-y-1 hover:shadow-xl hover:bg-[#ffd700]/95 transition-all flex items-center gap-2 hover:scale-[1.02]"
          >
            <Sparkles className="w-5 h-5 text-[#705e00]" />
            {t.exploreGames}
          </button>
          <button
            id="btn-hero-menu"
            onClick={() => onPageChange("cafe")}
            className="border-2 border-white text-white font-bold px-8 py-4 rounded-xl text-sm md:text-base hover:bg-white/10 transition-all flex items-center gap-2 hover:scale-[1.02]"
          >
            <Coffee className="w-5 h-5 text-white" />
            {t.viewMenu}
          </button>
        </div>

        {/* Quick Booking Ticket Gateway on Hero */}
        <button 
          id="btn-hero-booking-badge"
          onClick={onOpenBooking}
          className="mt-4 bg-white hover:bg-gray-100 text-[#705e00] font-bold px-5 py-3 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-2.5 text-xs md:text-sm transition-all active:scale-95 hover:scale-[1.02]"
        >
          <span className="w-2.5 h-2.5 bg-green-500 rounded-full animate-ping"></span>
          <span>{t.bookNow}</span>
          <ArrowUpRight className="w-4 h-4 text-[#705d00]" />
        </button>
      </motion.div>
    </section>
  );
}
