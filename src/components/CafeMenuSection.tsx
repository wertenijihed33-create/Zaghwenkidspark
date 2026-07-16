import React, { useState } from "react";
import { translations, menuItems } from "../data";
import { Language, MenuItem } from "../types";
import { Search, ShoppingBag, Plus, Minus, Trash2, Check, Sparkles, Coffee, GlassWater } from "lucide-react";

interface CafeMenuSectionProps {
  lang: Language;
}

export default function CafeMenuSection({ lang }: CafeMenuSectionProps) {
  const t = translations[lang];
  const [activeCategory, setActiveCategory] = useState<"all" | "hot" | "cold" | "special">("all");
  const [searchQuery, setSearchQuery] = useState("");
  
  // Cart state
  const [cart, setCart] = useState<Record<string, number>>({});
  const [orderSent, setOrderSent] = useState(false);

  // Filter items
  const filteredItems = menuItems.filter((item) => {
    const matchesCategory = activeCategory === "all" || item.category === activeCategory;
    const itemLabel = item.name[lang].toLowerCase();
    const query = searchQuery.toLowerCase();
    const matchesSearch = itemLabel.includes(query);
    return matchesCategory && matchesSearch;
  });

  // Cart operations
  const addToCart = (id: string) => {
    setCart((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => {
      const copy = { ...prev };
      if (copy[id] <= 1) {
        delete copy[id];
      } else {
        copy[id] -= 1;
      }
      return copy;
    });
  };

  const clearItem = (id: string) => {
    setCart((prev) => {
      const copy = { ...prev };
      delete copy[id];
      return copy;
    });
  };

  // Get total cart price
  const cartTotalPrice = Object.entries(cart).reduce((total: number, [id, qty]) => {
    const item = menuItems.find((m) => m.id === id);
    return total + (item ? item.price * (qty as number) : 0);
  }, 0);

  const cartTotalQty = (Object.values(cart) as number[]).reduce((sum: number, qty: number) => sum + qty, 0);

  const handleCheckout = () => {
    if (cartTotalQty === 0) return;
    setOrderSent(true);
    setTimeout(() => {
      setOrderSent(false);
      setCart({});
    }, 5000);
  };

  return (
    <div className="space-y-12 animate-in fade-in duration-300">
      {/* Category and Search Row */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-[#f6edda]/80 p-4 rounded-2xl border border-[#d0c6ab]/60">
        {/* Search */}
        <div className="relative w-full md:w-80">
          <input
            id="cafe-search-input"
            type="text"
            placeholder={t.searchPlaceholder}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-[#d0c6ab] bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#705d00]/30"
            dir={lang === "ar" ? "rtl" : "ltr"}
          />
          <Search className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
        </div>

        {/* Filter chips */}
        <div className="flex flex-wrap gap-2 justify-center">
          {(["all", "hot", "cold", "special"] as const).map((cat) => {
            const labelMap = {
              all: t.categoryAll,
              hot: t.categoryHot,
              cold: t.categoryCold,
              special: t.categorySpecial,
            };
            const isActive = activeCategory === cat;
            return (
              <button
                id={`filter-chip-${cat}`}
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full font-semibold text-sm transition-all shadow-sm ${
                  isActive
                    ? "bg-[#705d00] text-white"
                    : "bg-white text-gray-700 hover:bg-[#eae2cf]/50 border border-[#d0c6ab]"
                }`}
              >
                {labelMap[cat]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Grid: Left is Menu Lists, Right is Order simulator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" dir={lang === "ar" ? "rtl" : "ltr"}>
        
        {/* Menu Listings (Lg-span 7) */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* List display */}
          <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-[#d0c6ab]/70 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5 text-[#705d00] pointer-events-none">
              <Coffee className="w-48 h-48" />
            </div>

            <div className="flex items-center gap-3 mb-8 border-b-2 border-[#705d00]/20 pb-4">
              <div className="w-10 h-10 rounded-full bg-[#f6edda] flex items-center justify-center text-[#705d00]">
                <Coffee className="w-5 h-5" />
              </div>
              <h2 className="text-2xl font-bold font-display text-[#705d00]">
                {activeCategory === "hot" && t.hotDrinks}
                {activeCategory === "cold" && t.coldDrinks}
                {activeCategory === "special" && t.specialties}
                {activeCategory === "all" && t.cafeMenu}
              </h2>
            </div>

            {filteredItems.length === 0 ? (
              <p className="text-gray-500 text-center py-8">Aucun article ne correspond à votre recherche.</p>
            ) : (
              <ul className="space-y-5">
                {filteredItems.map((item) => (
                  <li 
                    id={`menu-item-${item.id}`}
                    key={item.id} 
                    className="group flex items-center justify-between gap-4 py-1"
                  >
                    <div className="flex-grow flex items-end">
                      <span className="font-bold text-gray-900 group-hover:text-[#705d00] transition-colors">
                        {item.name[lang]}
                        {item.isPopular && (
                          <span className="bg-[#ffd700] text-[#705e00] text-[10px] px-2 py-0.5 rounded-full font-semibold mr-2 inline-flex items-center gap-0.5">
                            <Sparkles className="w-3 h-3 inline" />
                            {lang === "ar" ? "مميز" : "Popular"}
                          </span>
                        )}
                      </span>
                      <span className="flex-grow border-b-2 border-dotted border-[#d0c6ab] mx-3 mb-1"></span>
                    </div>

                    <div className="flex items-center gap-4 shrink-0">
                      <span className="font-mono font-extrabold text-[#705d00] text-lg">
                        {item.price.toFixed(3)} <span className="text-xs font-semibold">{t.currency}</span>
                      </span>
                      <button
                        id={`btn-add-item-${item.id}`}
                        onClick={() => addToCart(item.id)}
                        className="w-8 h-8 rounded-full bg-[#f6edda] hover:bg-[#705d00] hover:text-white text-[#705d00] flex items-center justify-center transition-all shadow-sm active:scale-90"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Secondary Visual Card */}
          <div className="relative overflow-hidden rounded-2xl h-64 shadow-md group border border-[#d0c6ab]/70">
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-115"
              style={{
                backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuAij9QtB7ihyfZ3wpKLe1brLh-0rd_IAHZBthtqgoV8LIjXfvxjGs-C__oA64XqXappNPX1SnRMGtboey18BBBLkX0Bdz0Um6N_2Aui0r5nVJOrjYMI-ZJX9ccjG45C-GOV7AliKXJl_g93Zf7q6dPEpUFmdw1Or9JhnCKwpjuP_9nSoR-YUeZJyDylAE5g0JtSW_72OoO2rsKv1LVzQ3OeTMp5siY1CH5_JsYwQuz9saz_R6-PYlwX3W1ecxJWyx1B6UYkfFclZPxu')`,
              }}
            ></div>
            <div className="absolute inset-0 bg-[#705d00]/35 mix-blend-multiply"></div>
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent text-white text-right">
              <p className="font-bold text-lg md:text-xl italic">{t.momentsHappiness}</p>
            </div>
          </div>
        </div>

        {/* Order Simulator Widget (Lg-span 5) */}
        <div className="lg:col-span-5">
          <div className="bg-[#f6edda] p-6 rounded-2xl border-2 border-[#705d00]/25 shadow-xl sticky top-24 space-y-6">
            <div className="flex items-center gap-3 border-b border-[#d0c6ab] pb-4 justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-6 h-6 text-[#705d00]" />
                <h3 className="font-bold text-lg font-display text-gray-900">{t.virtualCafeOrder}</h3>
              </div>
              {cartTotalQty > 0 && (
                <span className="bg-[#705d00] text-white font-mono text-xs px-2.5 py-1 rounded-full">
                  {cartTotalQty}
                </span>
              )}
            </div>

            {orderSent ? (
              <div className="bg-green-100 border border-green-300 text-green-800 p-4 rounded-xl text-center space-y-2 py-8 animate-pulse">
                <Check className="w-8 h-8 mx-auto text-green-600 mb-2" />
                <p className="font-bold">{t.orderSent}</p>
              </div>
            ) : cartTotalQty === 0 ? (
              <div className="text-center py-12 text-gray-500 space-y-3">
                <Coffee className="w-12 h-12 mx-auto text-[#705d00]/35" />
                <p className="text-sm px-4">{t.emptyCart}</p>
              </div>
            ) : (
              <div className="space-y-4">
                {/* Cart list */}
                <div className="max-h-60 overflow-y-auto space-y-3 pr-1">
                  {Object.entries(cart).map(([id, qty]) => {
                    const item = menuItems.find((m) => m.id === id);
                    if (!item) return null;
                    return (
                      <div 
                        id={`cart-item-${id}`}
                        key={id} 
                        className="flex justify-between items-center bg-white p-3 rounded-xl shadow-sm border border-[#d0c6ab]/40"
                      >
                        <div>
                          <p className="font-bold text-gray-900 text-sm">{item.name[lang]}</p>
                          <p className="text-xs text-gray-500 font-mono">{(item.price * (qty as number)).toFixed(3)} {t.currency}</p>
                        </div>

                        {/* Controls */}
                        <div className="flex items-center gap-2.5">
                          <button
                            id={`btn-cart-dec-${id}`}
                            onClick={() => removeFromCart(id)}
                            className="w-7 h-7 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center transition-colors"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="font-mono font-bold text-gray-900 text-sm w-4 text-center">{qty}</span>
                          <button
                            id={`btn-cart-inc-${id}`}
                            onClick={() => addToCart(id)}
                            className="w-7 h-7 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                          <button
                            id={`btn-cart-trash-${id}`}
                            onClick={() => clearItem(id)}
                            className="text-red-500 hover:text-red-700 p-1"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Bill details */}
                <div className="border-t border-[#d0c6ab] pt-4 space-y-2">
                  <div className="flex justify-between font-bold text-lg text-gray-900">
                    <span>{t.totalOrderPrice}:</span>
                    <span className="text-[#705d00] font-mono">{cartTotalPrice.toFixed(3)} {t.currency}</span>
                  </div>
                </div>

                <button
                  id="btn-cart-checkout"
                  onClick={handleCheckout}
                  className="w-full bg-[#705d00] hover:bg-[#544600] text-white font-bold py-3 px-4 rounded-xl shadow-md hover:shadow-lg active:translate-y-0.5 transition-all text-center"
                >
                  {t.checkoutOrder}
                </button>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
