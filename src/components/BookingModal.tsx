import React, { useState } from "react";
import { translations } from "../data";
import { Language } from "../types";
import { X, Calendar, Clock, Users, Ticket, CheckCircle2 } from "lucide-react";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

export default function BookingModal({ isOpen, onClose, lang }: BookingModalProps) {
  const t = translations[lang];
  const [date, setDate] = useState("");
  const [time, setTime] = useState("10:00");
  const [kids, setKids] = useState(1);
  const [adults, setAdults] = useState(1);
  const [pkg, setPkg] = useState<"premium" | "standard" | "custom">("standard");
  const [success, setSuccess] = useState(false);
  const [ticketCode, setTicketCode] = useState("");

  if (!isOpen) return null;

  // Estimate total price
  let ratePerKid = 15; // Custom
  if (pkg === "premium") ratePerKid = 35;
  if (pkg === "standard") ratePerKid = 22;

  const total = kids * ratePerKid + adults * 5; // adults entry fee or coffee fee

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!date) return;
    const code = "ZKP-" + Math.floor(100000 + Math.random() * 900000);
    setTicketCode(code);
    setSuccess(true);

    try {
      await fetch("/api/reserve", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          date,
          time,
          kids,
          adults,
          formula: pkg,
          ticketCode: code,
          total,
        }),
      });
    } catch (error) {
      console.error("Error sending reservation notification:", error);
    }
  };

  const handleReset = () => {
    setDate("");
    setTime("10:00");
    setKids(1);
    setAdults(1);
    setPkg("standard");
    setSuccess(false);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div 
        id="booking-modal-card"
        className="bg-[#fff9ef] rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] flex flex-col overflow-hidden border border-[#d0c6ab] animate-in fade-in duration-200 my-auto"
      >
        {/* Header */}
        <div className="bg-[#705d00] text-white p-5 flex justify-between items-center shrink-0">
          <div className="flex items-center gap-2">
            <Ticket className="w-6 h-6" />
            <h3 className="font-bold text-lg font-display">{t.bookModalTitle}</h3>
          </div>
          <button 
            id="close-booking-modal"
            onClick={onClose} 
            className="text-white/80 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <div className="overflow-y-auto flex-grow scrollbar-thin">
          {success ? (
            <div className="p-6 text-center space-y-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto text-green-600">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <div>
                <h4 className="text-xl font-bold text-gray-900">{t.successBooking}</h4>
                <p className="text-2xl font-mono font-extrabold text-[#705d00] mt-2 tracking-widest">{ticketCode}</p>
              </div>

              <div className="bg-[#f6edda] p-4 rounded-xl text-sm space-y-2 text-right border border-[#d0c6ab]" dir={lang === "ar" ? "rtl" : "ltr"}>
                <div className="flex justify-between border-b border-[#d0c6ab]/40 pb-1">
                  <span className="text-gray-500">{t.selectDate}:</span>
                  <span className="font-medium text-gray-900">{date}</span>
                </div>
                <div className="flex justify-between border-b border-[#d0c6ab]/40 pb-1">
                  <span className="text-gray-500">{t.selectTime}:</span>
                  <span className="font-medium text-gray-900">{time}</span>
                </div>
                <div className="flex justify-between border-b border-[#d0c6ab]/40 pb-1">
                  <span className="text-gray-500">{t.kidsCount}:</span>
                  <span className="font-medium text-gray-900">{kids}</span>
                </div>
                <div className="flex justify-between pb-1">
                  <span className="text-gray-500">{t.totalPrice}:</span>
                  <span className="font-bold text-[#705d00]">{total.toFixed(3)} {t.currency}</span>
                </div>
              </div>

              <p className="text-xs text-gray-500 leading-relaxed">{t.ticketInstructions}</p>

              <div className="flex gap-3 justify-center">
                <button
                  id="btn-book-another"
                  onClick={handleReset}
                  className="bg-[#705d00] text-white px-5 py-2 rounded-lg font-medium hover:bg-[#544600] transition-colors"
                >
                  {t.bookNow}
                </button>
                <button
                  id="btn-close-success"
                  onClick={onClose}
                  className="border border-[#7e775f] text-gray-700 px-5 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors"
                >
                  {t.thankYou.split("!")[0]}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="p-6 space-y-5" dir={lang === "ar" ? "rtl" : "ltr"}>
              {/* Date and Time */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2 text-right">
                  <label className="text-sm font-semibold text-gray-700 flex items-center gap-1 justify-end">
                    <Calendar className="w-4 h-4 text-[#705d00]" />
                    {t.selectDate}
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    required
                    min="2026-06-27"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-[#d0c6ab] bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#705d00]/30"
                  />
                </div>

                <div className="space-y-2 text-right">
                  <label className="text-sm font-semibold text-gray-700 flex items-center gap-1 justify-end">
                    <Clock className="w-4 h-4 text-[#705d00]" />
                    {t.selectTime}
                  </label>
                  <select
                    id="booking-time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-[#d0c6ab] bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#705d00]/30"
                  >
                    <option value="10:00">10:00</option>
                    <option value="12:00">12:00</option>
                    <option value="14:00">14:00</option>
                    <option value="16:00">16:00</option>
                    <option value="18:00">18:00</option>
                    <option value="20:00">20:00</option>
                  </select>
                </div>
              </div>

              {/* Kids and Adults count */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2 text-right">
                  <label className="text-sm font-semibold text-gray-700 flex items-center gap-1 justify-end">
                    <Users className="w-4 h-4 text-[#705d00]" />
                    {t.kidsCount}
                  </label>
                  <input
                    id="booking-kids-count"
                    type="number"
                    min="1"
                    max="10"
                    value={kids}
                    onChange={(e) => setKids(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-full p-2.5 rounded-lg border border-[#d0c6ab] bg-white text-gray-900 text-center focus:outline-none focus:ring-2 focus:ring-[#705d00]/30"
                  />
                </div>

                <div className="space-y-2 text-right">
                  <label className="text-sm font-semibold text-gray-700 flex items-center gap-1 justify-end">
                    <Users className="w-4 h-4 text-[#705d00]" />
                    {t.adultsCount}
                  </label>
                  <input
                    id="booking-adults-count"
                    type="number"
                    min="1"
                    max="10"
                    value={adults}
                    onChange={(e) => setAdults(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-full p-2.5 rounded-lg border border-[#d0c6ab] bg-white text-gray-900 text-center focus:outline-none focus:ring-2 focus:ring-[#705d00]/30"
                  />
                </div>
              </div>

              {/* Package selector */}
              <div className="space-y-2 text-right">
                <label className="text-sm font-semibold text-gray-700 block">{t.selectPackage}</label>
                <div className="space-y-2">
                  <label className="flex items-center gap-3 p-3 bg-white hover:bg-[#f6edda]/40 rounded-xl border border-[#d0c6ab] cursor-pointer transition-colors">
                    <input
                      id="package-standard"
                      type="radio"
                      name="package"
                      checked={pkg === "standard"}
                      onChange={() => setPkg("standard")}
                      className="accent-[#705d00] w-4 h-4"
                    />
                    <div className="flex-grow">
                      <p className="font-semibold text-gray-900 text-sm">{t.standardPackage}</p>
                      <p className="text-xs text-gray-500">22.000 {t.currency} / {t.kidsCount.split(" ")[1] || "enfant"}</p>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 p-3 bg-white hover:bg-[#f6edda]/40 rounded-xl border border-[#d0c6ab] cursor-pointer transition-colors">
                    <input
                      id="package-premium"
                      type="radio"
                      name="package"
                      checked={pkg === "premium"}
                      onChange={() => setPkg("premium")}
                      className="accent-[#705d00] w-4 h-4"
                    />
                    <div className="flex-grow">
                      <p className="font-semibold text-gray-900 text-sm">{t.premiumPackage}</p>
                      <p className="text-xs text-gray-500">35.000 {t.currency} / {t.kidsCount.split(" ")[1] || "enfant"}</p>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 p-3 bg-white hover:bg-[#f6edda]/40 rounded-xl border border-[#d0c6ab] cursor-pointer transition-colors">
                    <input
                      id="package-custom"
                      type="radio"
                      name="package"
                      checked={pkg === "custom"}
                      onChange={() => setPkg("custom")}
                      className="accent-[#705d00] w-4 h-4"
                    />
                    <div className="flex-grow">
                      <p className="font-semibold text-gray-900 text-sm">{t.customPackage}</p>
                      <p className="text-xs text-gray-500">15.000 {t.currency} / {t.kidsCount.split(" ")[1] || "enfant"}</p>
                    </div>
                  </label>
                </div>
              </div>

              {/* Total price estimator */}
              <div className="bg-[#f0e7d5] p-4 rounded-xl flex justify-between items-center border border-[#d0c6ab]/70">
                <span className="font-bold text-gray-800">{t.totalPrice}:</span>
                <span className="text-xl font-extrabold text-[#705d00]">{total.toFixed(3)} {t.currency}</span>
              </div>

              {/* Submit */}
              <button
                id="btn-confirm-booking-submit"
                type="submit"
                className="w-full bg-[#705d00] hover:bg-[#544600] active:translate-y-0.5 text-white py-3 px-4 rounded-xl font-bold transition-all shadow-md hover:shadow-lg"
              >
                {t.confirmBooking}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
