import React, { useState } from "react";
import { translations, initialReviews } from "../data";
import { Language, Review } from "../types";
import { Star, MessageSquare, Plus, User, Heart } from "lucide-react";

interface ReviewsSectionProps {
  lang: Language;
}

export default function ReviewsSection({ lang }: ReviewsSectionProps) {
  const t = translations[lang];
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(5);
  const [showForm, setShowForm] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;

    const newReview: Review = {
      id: "custom-" + Date.now(),
      name,
      rating,
      comment,
      date: new Date().toISOString().split("T")[0],
    };

    setReviews([newReview, ...reviews]);
    setName("");
    setComment("");
    setRating(5);
    setSubmitted(true);
    setShowForm(false);
    
    setTimeout(() => {
      setSubmitted(false);
    }, 4000);
  };

  const getAverageRating = () => {
    if (reviews.length === 0) return "0.0";
    const total = reviews.reduce((sum, r) => sum + r.rating, 0);
    return (total / reviews.length).toFixed(1);
  };

  return (
    <div className="space-y-12 py-12 border-t border-[#d0c6ab]/50 animate-in fade-in duration-300">
      {/* Header and Stats */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-6" dir={lang === "ar" ? "rtl" : "ltr"}>
        <div className="text-right">
          <h2 className="text-2xl md:text-3xl font-extrabold font-display text-[#705d00] flex items-center gap-2 justify-end">
            <MessageSquare className="w-6 h-6 text-[#705d00]" />
            {t.reviewsTitle}
          </h2>
          <p className="text-gray-500 mt-1 text-sm">{t.reviewsDesc}</p>
        </div>

        <div className="flex items-center gap-6 bg-white p-4 rounded-2xl border border-[#d0c6ab]/60 shadow-sm">
          {/* Average Badge */}
          <div className="text-center">
            <span className="text-3xl font-extrabold text-gray-900 font-mono">{getAverageRating()}</span>
            <div className="flex gap-0.5 justify-center mt-1 text-amber-500">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star 
                  key={s} 
                  className={`w-4 h-4 ${parseFloat(getAverageRating()) >= s ? "fill-amber-500" : "text-gray-200"}`} 
                />
              ))}
            </div>
            <p className="text-xs text-gray-500 mt-1">{reviews.length} {lang === "ar" ? "تقييمات" : "avis"}</p>
          </div>

          <button
            id="btn-toggle-review-form"
            onClick={() => setShowForm(!showForm)}
            className="bg-[#705d00] hover:bg-[#544600] text-white font-bold py-2.5 px-5 rounded-xl transition-all shadow-md hover:shadow-lg flex items-center gap-2 text-sm"
          >
            <Plus className="w-4 h-4" />
            {t.writeReview}
          </button>
        </div>
      </div>

      {submitted && (
        <div className="bg-green-100 border border-green-300 text-green-800 p-4 rounded-xl text-center font-bold">
          {lang === "ar" ? "شكرًا لتقييمك الرائع! لقد تم نشره بنجاح." : "Merci pour votre avis précieux ! Il a été publié avec succès."}
        </div>
      )}

      {/* Review Write Form */}
      {showForm && (
        <form 
          onSubmit={handleSubmit} 
          className="bg-white p-6 rounded-2xl border-2 border-[#705d00]/30 shadow-md space-y-4 max-w-xl mx-auto"
          dir={lang === "ar" ? "rtl" : "ltr"}
        >
          <div className="flex justify-between items-center border-b border-gray-100 pb-3">
            <h4 className="font-bold text-[#705d00] font-display">{t.writeReview}</h4>
            {/* Stars Selector */}
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <button
                  id={`btn-star-select-${s}`}
                  key={s}
                  type="button"
                  onClick={() => setRating(s)}
                  className="text-amber-500 hover:scale-115 transition-transform"
                >
                  <Star className={`w-6 h-6 ${rating >= s ? "fill-amber-500" : "text-gray-300"}`} />
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1 text-right">
            <label className="text-xs font-bold text-gray-600 block">{t.yourName}</label>
            <input
              id="review-input-name"
              type="text"
              required
              placeholder={lang === "ar" ? "ادخل اسمك هنا..." : "Entrez votre nom..."}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-2.5 rounded-lg border border-[#d0c6ab] bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#705d00]/30"
            />
          </div>

          <div className="space-y-1 text-right">
            <label className="text-xs font-bold text-gray-600 block">{t.yourComment}</label>
            <textarea
              id="review-input-comment"
              required
              rows={3}
              placeholder={lang === "ar" ? "اكتب تعليقك وتجربتك بالتفصيل..." : "Écrivez votre commentaire..."}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="w-full p-2.5 rounded-lg border border-[#d0c6ab] bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#705d00]/30"
            ></textarea>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              id="btn-cancel-review"
              type="button"
              onClick={() => setShowForm(false)}
              className="px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors text-sm"
            >
              {lang === "ar" ? "إلغاء" : "Annuler"}
            </button>
            <button
              id="btn-submit-review-form"
              type="submit"
              className="px-5 py-2 bg-[#705d00] hover:bg-[#544600] text-white font-bold rounded-lg transition-colors text-sm"
            >
              {t.submitReview}
            </button>
          </div>
        </form>
      )}

      {/* Review List Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" dir={lang === "ar" ? "rtl" : "ltr"}>
        {reviews.map((r) => (
          <div
            id={`review-card-${r.id}`}
            key={r.id}
            className="bg-white p-6 rounded-2xl border border-[#d0c6ab]/50 shadow-sm space-y-4 hover:shadow-md transition-shadow relative flex flex-col justify-between"
          >
            <div className="space-y-3">
              {/* Header */}
              <div className="flex justify-between items-start gap-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#f6edda] flex items-center justify-center text-[#705d00] shrink-0 font-bold font-display border border-[#d0c6ab]">
                    {r.name.trim().charAt(0)}
                  </div>
                  <div>
                    <h5 className="font-bold text-gray-900 text-sm leading-tight">{r.name}</h5>
                    <span className="text-[10px] text-gray-400 font-mono">{r.date}</span>
                  </div>
                </div>

                {/* Rating */}
                <div className="flex gap-0.5 text-amber-500">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star 
                      key={s} 
                      className={`w-3.5 h-3.5 ${r.rating >= s ? "fill-amber-500" : "text-gray-200"}`} 
                    />
                  ))}
                </div>
              </div>

              {/* Comment text */}
              <p className="text-gray-600 text-xs md:text-sm leading-relaxed italic text-right">
                "{r.comment}"
              </p>
            </div>

            {/* Accent footer icon */}
            <div className="flex justify-between items-center pt-3 border-t border-gray-100 text-gray-400">
              <span className="text-[10px] bg-gray-50 text-[#705d00] px-2 py-0.5 rounded font-semibold flex items-center gap-1">
                <Heart className="w-3 h-3 fill-current" />
                Verified Visitor
              </span>
              <User className="w-4 h-4 text-[#705d00]/30" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
