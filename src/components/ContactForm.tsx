import React, { useState } from "react";
import { translations } from "../data";
import { Language } from "../types";
import { MapPin, Phone, Mail, Clock, Send, Check } from "lucide-react";

interface ContactFormProps {
  lang: Language;
}

export default function ContactForm({ lang }: ContactFormProps) {
  const t = translations[lang];
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    
    try {
      setSent(true);
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
        }),
      });

      if (!response.ok) {
        console.error("Failed to send contact notification email");
      }
    } catch (error) {
      console.error("Error sending contact notification:", error);
    } finally {
      setTimeout(() => {
        setSent(false);
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
      }, 4500);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-in fade-in duration-300">
      
      {/* Contact Form Details (Lg-span 7) */}
      <div className="lg:col-span-7 bg-white rounded-3xl p-6 md:p-8 border border-[#d0c6ab]/60 shadow-sm space-y-6" dir={lang === "ar" ? "rtl" : "ltr"}>
        <div className="text-right">
          <h2 className="text-2xl md:text-3xl font-extrabold font-display text-[#705d00]">{t.contactHeader}</h2>
          <p className="text-gray-500 text-sm mt-1">{t.contactDesc}</p>
        </div>

        {sent ? (
          <div className="bg-green-100 border border-green-300 text-green-800 p-6 rounded-2xl text-center space-y-2 py-12">
            <Check className="w-12 h-12 mx-auto text-green-600 mb-2" />
            <p className="font-extrabold text-lg">{t.contactSuccess}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1 text-right">
                <label className="text-xs font-bold text-gray-600 block">{t.fullName}</label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  placeholder={lang === "ar" ? "ادخل اسمك الكامل هنا..." : "Entrez votre nom complet..."}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[#d0c6ab] bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#705d00]/30"
                />
              </div>

              <div className="space-y-1 text-right">
                <label className="text-xs font-bold text-gray-600 block">{t.emailAddress}</label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[#d0c6ab] bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#705d00]/30 text-left"
                />
              </div>
            </div>

            <div className="space-y-1 text-right">
              <label className="text-xs font-bold text-gray-600 block">{t.subject}</label>
              <input
                id="contact-subject"
                type="text"
                placeholder={lang === "ar" ? "ما هو موضوع استفسارك؟" : "Quel est le sujet de votre message ?"}
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-[#d0c6ab] bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#705d00]/30"
              />
            </div>

            <div className="space-y-1 text-right">
              <label className="text-xs font-bold text-gray-600 block">{t.message}</label>
              <textarea
                id="contact-message"
                required
                rows={4}
                placeholder={lang === "ar" ? "اكتب تفاصيل طلبك هنا وسيقوم فريقنا بالرد عليك سريعاً..." : "Écrivez votre message..."}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-[#d0c6ab] bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#705d00]/30"
              ></textarea>
            </div>

            <button
              id="btn-send-contact-msg"
              type="submit"
              className="w-full bg-[#705d00] hover:bg-[#544600] text-white font-bold py-3 px-4 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              {t.sendBtn}
            </button>
          </form>
        )}
      </div>

      {/* Info Sidebar (Lg-span 5) */}
      <div className="lg:col-span-5 space-y-6 text-right" dir={lang === "ar" ? "rtl" : "ltr"}>
        
        {/* Detail cards */}
        <div className="bg-white p-6 rounded-3xl border border-[#d0c6ab]/60 shadow-sm space-y-5">
          <h3 className="font-extrabold text-[#705d00] text-lg font-display border-b border-[#d0c6ab]/40 pb-2">
            {t.detailsLabel}
          </h3>

          <div className="space-y-4">
            <div className="flex gap-4 items-start">
              <div className="bg-[#f6edda] p-3 rounded-xl text-[#705d00] shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-gray-400 font-bold">{t.locationLabel}</p>
                <p className="font-semibold text-gray-900 text-sm mt-0.5">{t.locationValue}</p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="bg-[#0897ff]/10 p-3 rounded-xl text-[#0061a7] shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-gray-400 font-bold">{t.phoneLabel}</p>
                <a href="tel:+21625980622" className="font-extrabold text-[#0061a7] text-base mt-0.5 block hover:underline">
                  {t.phoneValue}
                </a>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="bg-[#ffceca] p-3 rounded-xl text-red-600 shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-gray-400 font-bold">Email</p>
                <p className="font-semibold text-gray-900 text-sm mt-0.5">contact@zaghouankidspark.com</p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="bg-green-100 p-3 rounded-xl text-green-700 shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-gray-400 font-bold">{lang === "ar" ? "أوقات العمل" : "Horaires"}</p>
                <p className="font-semibold text-gray-900 text-sm mt-0.5">
                  {lang === "ar" ? "كل يوم: من 10:00 صباحًا إلى 22:00 مساءً" : "Tous les jours: 10:00 - 22:00"}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Map mockup */}
        <div className="overflow-hidden rounded-3xl border border-[#d0c6ab]/70 shadow-sm h-48 bg-gray-100 relative group">
          <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuCh8yWdZd---E4hLNaYunrfDoSMw9sXacfeegGJhvUC1RtOAAEQJ2As8kU362p1Rgb1NdUBW89e8tvUmmb2zw4haKAJFmXskMc39kEifYia3akDfAk_9hVdmyZrLa-NN0RGtgPJwhKPHBpmN13YCFz924vzWTRcT_PH6SQyD_gPHaB8t14NQF-CKF4eOXEjnleDoBLCH0Pjv6Vp3jG0Zfn397OYFkSdgSdgBsRM4KFd1zRN_kO2hnQL-bmhKbHKUiJG9nT3kpt_r7ck')` }}></div>
          <div className="absolute inset-0 bg-[#705d00]/15 mix-blend-color hover:opacity-0 transition-opacity"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="bg-white/90 backdrop-blur-sm text-[#705d00] font-bold px-4 py-2.5 rounded-full shadow-lg text-xs flex items-center gap-2 border border-[#d0c6ab]">
              <MapPin className="w-4 h-4 text-red-500" />
              {t.locationValue}
            </span>
          </div>
        </div>

      </div>

    </div>
  );
}
