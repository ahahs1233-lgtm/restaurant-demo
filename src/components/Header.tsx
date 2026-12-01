import React, { useState } from 'react';
import { Globe, Search, ShoppingBag, X } from 'lucide-react';
import { Language, Product, ScreenId } from '../types/store';
import { CATEGORY_LABELS, UI_TEXT } from '../data/translations';
import { formatIqd } from '../utils/storage';

interface HeaderProps {
  lang: Language;
  activeScreen: ScreenId;
  cartCount: number;
  searchQuery: string;
  products: Product[];
  onSearchChange: (q: string) => void;
  onNavigate: (screen: ScreenId) => void;
  onSelectProduct: (productId: string) => void;
  onToggleLanguage: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  activeScreen,
  cartCount,
  searchQuery,
  products,
  onSearchChange,
  onNavigate,
  onSelectProduct,
  onToggleLanguage,
}) => {
  const [searchOpen, setSearchOpen] = useState(false);
  const t = UI_TEXT[lang];

  const normalized = searchQuery.trim().toLowerCase();
  const searchResults = normalized
    ? products
        .filter((p) => {
          const catAr = CATEGORY_LABELS[p.category].ar;
          const catEn = CATEGORY_LABELS[p.category].en.toLowerCase();
          return (
            p.nameAr.toLowerCase().includes(normalized) ||
            p.nameEn.toLowerCase().includes(normalized) ||
            catAr.includes(normalized) ||
            catEn.includes(normalized) ||
            p.sku.toLowerCase().includes(normalized)
          );
        })
        .slice(0, 6)
    : [];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#ECE8E0]">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 h-13 lg:h-16 flex items-center justify-between gap-3 lg:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => {
            setSearchOpen(false);
            onNavigate('home');
          }}
          className="flex items-baseline gap-2 shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A152] rounded-lg px-1 py-1"
          aria-label="ATHAR Home"
        >
          <span className="text-xl lg:text-2xl font-extrabold tracking-tight text-[#111111]">
            {t.brandName}
          </span>
          <span className="font-editorial text-xs lg:text-sm font-semibold tracking-[0.2em] text-[#8E6D28]">
            {t.brandSub}
          </span>
        </button>

        {/* Zone 2: Desktop Single-Line Navigation */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold text-[#5A5853]">
          {(
            [
              { id: 'home', label: t.home },
              { id: 'categories', label: t.categories },
              { id: 'favorites', label: t.favorites },
              { id: 'profile', label: t.profile },
            ] as const
          ).map((item) => {
            const isActive = activeScreen === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive ? 'text-[#111111]' : 'hover:text-[#111111]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute inset-x-0 -bottom-1 h-[1.5px] bg-[#C6A152]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Search Trigger, Language Switch, Cart */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Desktop inline compact search button / Mobile search icon */}
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label={t.searchTitle}
            className="flex items-center gap-2 h-10 px-2.5 sm:px-3.5 rounded-xl bg-[#F6F4EF] hover:bg-[#EFECE4] text-[#111111] transition-colors cursor-pointer"
          >
            <Search className="w-4 h-4 text-[#5A5853]" />
            <span className="hidden sm:inline text-xs font-medium text-[#6B675E] max-w-[140px] truncate">
              {searchQuery ? searchQuery : t.searchTitle}
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleLanguage}
            className="h-10 px-2.5 rounded-xl border border-[#E6E2DA] hover:border-[#111111] text-xs font-bold text-[#111111] flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            aria-label={t.languageLabel}
          >
            <Globe className="w-3.5 h-3.5 text-[#8E6D28]" />
            <span>{lang === 'ar' ? 'EN' : 'عربي'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setSearchOpen(false);
              onNavigate('cart');
            }}
            className="relative h-10 w-10 rounded-xl bg-[#111111] text-white hover:bg-[#262626] flex items-center justify-center transition-colors cursor-pointer shrink-0"
            aria-label={t.cart}
          >
            <ShoppingBag className="w-4 h-4" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -end-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#C6A152] text-[#111111] text-[10px] font-extrabold flex items-center justify-center tabular-nums shadow-xs">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Expandable Search Bar & Live Results */}
      {searchOpen && (
        <div className="border-t border-[#ECE8E0] bg-white shadow-lg">
          <div className="max-w-3xl mx-auto px-4 py-3">
            <div className="relative flex items-center">
              <Search className="w-4 h-4 text-[#78746D] absolute start-3.5 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={t.searchPlaceholder}
                autoFocus
                className="w-full h-11 ps-10 pe-10 rounded-xl bg-[#F6F4EF] border border-transparent focus:border-[#C6A152] focus:bg-white text-sm text-[#111111] placeholder:text-[#8C8880] outline-none transition-colors"
              />
              <button
                type="button"
                onClick={() => {
                  if (searchQuery) {
                    onSearchChange('');
                  } else {
                    setSearchOpen(false);
                  }
                }}
                className="absolute end-2 w-8 h-8 flex items-center justify-center text-[#5A5853] hover:text-[#111111] cursor-pointer"
                aria-label={t.clearSearch}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {normalized.length > 0 && (
              <div className="mt-3 divide-y divide-[#F0EDE6] max-h-80 overflow-y-auto">
                {searchResults.length === 0 ? (
                  <p className="py-6 text-center text-sm text-[#6B675E]">
                    {t.noSearchResults}
                  </p>
                ) : (
                  searchResults.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        setSearchOpen(false);
                        onSelectProduct(p.id);
                      }}
                      className="w-full py-2.5 px-2 flex items-center gap-3 hover:bg-[#FAF9F6] rounded-xl transition-colors text-start cursor-pointer"
                    >
                      <img
                        src={p.images[0]}
                        alt={lang === 'ar' ? p.nameAr : p.nameEn}
                        referrerPolicy="no-referrer"
                        className="w-12 h-14 object-cover rounded-lg bg-[#F6F4EF] shrink-0"
                        style={{ objectPosition: p.imagePosition || 'center center' }}
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-[11px] text-[#8E6D28] font-semibold">
                          {lang === 'ar'
                            ? CATEGORY_LABELS[p.category].ar
                            : CATEGORY_LABELS[p.category].en}
                        </p>
                        <p className="text-sm font-semibold text-[#111111] truncate">
                          {lang === 'ar' ? p.nameAr : p.nameEn}
                        </p>
                      </div>
                      <span className="text-xs font-bold text-[#111111] tabular-nums shrink-0">
                        {formatIqd(p.priceIqd, lang)}
                      </span>
                    </button>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
