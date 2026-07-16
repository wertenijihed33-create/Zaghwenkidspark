import React, { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import AttractionsList from "./components/AttractionsList";
import CafeMenuSection from "./components/CafeMenuSection";
import ReviewsSection from "./components/ReviewsSection";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";
import BookingModal from "./components/BookingModal";
import { translations } from "./data";
import { Language, PageId } from "./types";
import { Star, Shield, HelpCircle, Trophy, Sparkles, Smile, Coffee, Play } from "lucide-react";

export default function App() {
  const [lang, setLang] = useState<Language>("ar");
  const [currentPage, setCurrentPage] = useState<PageId>("home");
  const [bookingOpen, setBookingOpen] = useState(false);

  const t = translations[lang];

  // Helper to handle smooth page transition top scrolling
  const handlePageChange = (page: PageId) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#fff9ef] text-gray-800 font-sans selection:bg-[#ffd700] selection:text-[#705e00] flex flex-col justify-between">
      
      {/* Main Navigation Header */}
      <Header
        lang={lang}
        onLanguageChange={setLang}
        currentPage={currentPage}
        onPageChange={handlePageChange}
        onOpenBooking={() => setBookingOpen(true)}
      />

      {/* Hero display (Home / Cafe has custom header images) */}
      {(currentPage === "home" || currentPage === "cafe") && (
        <Hero
          lang={lang}
          onPageChange={handlePageChange}
          currentPage={currentPage}
          onOpenBooking={() => setBookingOpen(true)}
        />
      )}

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-grow w-full">
        
        {currentPage === "home" && (
          <div className="space-y-20 animate-in fade-in duration-300">
            
            {/* Core Values / Feature Blocks (Screenshot 1 & 2 styles) */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-8 text-right" dir={lang === "ar" ? "rtl" : "ltr"}>
              
              <div className="bg-white p-8 rounded-3xl border border-[#d0c6ab]/50 shadow-sm space-y-4 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-2xl bg-[#ffceca] text-red-600 flex items-center justify-center text-xl font-bold">
                  ❤️
                </div>
                <h3 className="text-xl font-black text-gray-900 font-display">
                  {t.familyAtmosphere}
                </h3>
                <p className="text-gray-500 text-xs md:text-sm leading-relaxed">
                  {t.familyAtmosphereDesc}
                </p>
              </div>

              <div className="bg-white p-8 rounded-3xl border border-[#d0c6ab]/50 shadow-sm space-y-4 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-2xl bg-[#f6edda] text-[#705d00] flex items-center justify-center text-xl font-bold">
                  ☕
                </div>
                <h3 className="text-xl font-black text-gray-900 font-display">
                  {t.highQuality}
                </h3>
                <p className="text-gray-500 text-xs md:text-sm leading-relaxed">
                  {t.highQualityDesc}
                </p>
              </div>

              <div className="bg-white p-8 rounded-3xl border border-[#d0c6ab]/50 shadow-sm space-y-4 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-2xl bg-[#0897ff]/10 text-[#0061a7] flex items-center justify-center text-xl font-bold">
                  😊
                </div>
                <h3 className="text-xl font-black text-gray-900 font-display">
                  {t.smilingService}
                </h3>
                <p className="text-gray-500 text-xs md:text-sm leading-relaxed">
                  {t.smilingServiceDesc}
                </p>
              </div>

            </section>

            {/* Attractions Teaser Preview */}
            <section className="space-y-8">
              <div className="flex flex-col md:flex-row justify-between items-end gap-4" dir={lang === "ar" ? "rtl" : "ltr"}>
                <div className="text-right">
                  <h2 className="text-2xl md:text-3xl font-extrabold font-display text-[#705d00]">
                    {t.ourZones}
                  </h2>
                  <p className="text-gray-500 text-sm mt-1">
                    {t.ourZonesDesc}
                  </p>
                </div>
                <button
                  id="btn-all-attractions"
                  onClick={() => handlePageChange("attractions")}
                  className="bg-[#f6edda] hover:bg-[#705d00] hover:text-white text-[#705d00] px-5 py-2.5 rounded-xl font-bold text-sm transition-all shadow-sm flex items-center gap-1 shrink-0"
                >
                  <span>{lang === "ar" ? "عرض جميع الألعاب ⟵" : "Voir tout ⟵"}</span>
                </button>
              </div>

              <AttractionsList lang={lang} />
            </section>

            {/* Cafe Teaser Section with the Cafe Interior picture */}
            <section className="bg-white rounded-3xl overflow-hidden shadow-sm border border-[#d0c6ab]/60" dir={lang === "ar" ? "rtl" : "ltr"}>
              <div className="grid grid-cols-1 md:grid-cols-12 items-center">
                
                {/* Photo (Span 5) */}
                <div className="md:col-span-5 h-64 md:h-full min-h-[300px] relative">
                  <img 
                    className="absolute inset-0 w-full h-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCh8yWdZd---E4hLNaYunrfDoSMw9sXacfeegGJhvUC1RtOAAEQJ2As8kU362p1Rgb1NdUBW89e8tvUmmb2zw4haKAJFmXskMc39kEifYia3akDfAk_9hVdmyZrLa-NN0RGtgPJwhKPHBpmN13YCFz924vzWTRcT_PH6SQyD_gPHaB8t14NQF-CKF4eOXEjnleDoBLCH0Pjv6Vp3jG0Zfn397OYFkSdgSdgBsRM4KFd1zRN_kO2hnQL-bmhKbHKUiJG9nT3kpt_r7ck" 
                    alt="Café Area for parents in Zaghouan"
                  />
                  <div className="absolute inset-0 bg-[#705d00]/10"></div>
                </div>

                {/* Text & features (Span 7) */}
                <div className="md:col-span-7 p-8 md:p-12 space-y-6 text-right">
                  <span className="text-xs bg-[#f6edda] text-[#705d00] font-bold px-3 py-1.5 rounded-full border border-[#d0c6ab] inline-block">
                    ☕ {t.parentsCorner}
                  </span>
                  
                  <h3 className="text-2xl md:text-3xl font-black text-gray-900 font-display leading-tight">
                    {t.cafeTitle}
                  </h3>

                  <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                    {t.cafeDesc}
                  </p>

                  {/* Highlights Grid */}
                  <div className="grid grid-cols-2 gap-4 pt-2">
                    <div className="bg-gray-50 p-3.5 rounded-xl border border-gray-100 flex items-center gap-2.5 justify-end">
                      <span className="text-sm font-bold text-gray-900">{t.freeWifi}</span>
                      <span className="text-[#0061a7] bg-[#0897ff]/10 p-1.5 rounded-lg">📶</span>
                    </div>

                    <div className="bg-gray-50 p-3.5 rounded-xl border border-gray-100 flex items-center gap-2.5 justify-end">
                      <span className="text-sm font-bold text-gray-900">{t.selectedBeans}</span>
                      <span className="text-[#705d00] bg-[#f6edda] p-1.5 rounded-lg">☕</span>
                    </div>

                    <div className="bg-gray-50 p-3.5 rounded-xl border border-gray-100 flex items-center gap-2.5 justify-end">
                      <span className="text-sm font-bold text-gray-900">{t.parkView}</span>
                      <span className="text-green-700 bg-green-50 p-1.5 rounded-lg">🛝</span>
                    </div>

                    <div className="bg-gray-50 p-3.5 rounded-xl border border-gray-100 flex items-center gap-2.5 justify-end">
                      <span className="text-sm font-bold text-gray-900">{t.airConditioning}</span>
                      <span className="text-red-700 bg-[#ffceca] p-1.5 rounded-lg">❄️</span>
                    </div>
                  </div>

                  <button
                    id="btn-goto-cafe-menu"
                    onClick={() => handlePageChange("cafe")}
                    className="bg-[#705d00] hover:bg-[#544600] text-white font-extrabold px-6 py-3 rounded-xl text-sm transition-colors shadow-md hover:shadow-lg inline-flex items-center gap-2"
                  >
                    <span>{t.viewMenu}</span>
                  </button>
                </div>

              </div>
            </section>

            {/* Quick Online Tickets banner (Screenshot 3 style) */}
            <section className="bg-gradient-to-r from-[#ffd700] to-[#705d00] text-white p-8 md:p-12 rounded-3xl shadow-xl flex flex-col md:flex-row justify-between items-center gap-8" dir={lang === "ar" ? "rtl" : "ltr"}>
              <div className="space-y-2 text-right md:max-w-xl">
                <h3 className="text-2xl md:text-3xl font-black font-display leading-tight">{t.readyToBook}</h3>
                <p className="text-white/95 text-xs md:text-sm leading-relaxed">{t.readyToBookDesc}</p>
              </div>
              <button
                id="btn-home-booking-banner"
                onClick={() => setBookingOpen(true)}
                className="bg-white hover:bg-gray-100 text-[#705e00] font-extrabold px-8 py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:scale-[1.03] active:scale-95 shrink-0 text-sm md:text-base"
              >
                {t.reserveYourSpot}
              </button>
            </section>

            {/* Testimonials section */}
            <ReviewsSection lang={lang} />

          </div>
        )}

        {currentPage === "attractions" && (
          <div className="space-y-12">
            <AttractionsList lang={lang} />
          </div>
        )}

        {currentPage === "cafe" && (
          <div className="space-y-12">
            <CafeMenuSection lang={lang} />
          </div>
        )}

        {currentPage === "contact" && (
          <div className="space-y-12">
            <ContactForm lang={lang} />
          </div>
        )}

      </main>

      {/* Global Brand Footer */}
      <Footer lang={lang} onPageChange={handlePageChange} />

      {/* Dynamic booking ticket gateway modal */}
      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        lang={lang}
      />

    </div>
  );
}
