import React, { useState } from 'react';
import { Heart, Sparkles } from 'lucide-react';
import { Language, Product } from '../types/store';
import { CATEGORY_LABELS, UI_TEXT } from '../data/translations';
import { formatIqd, getDiscountPercent } from '../utils/storage';

interface ProductCardProps {
  product: Product;
  lang: Language;
  isFavorite: boolean;
  onSelect: (productId: string) => void;
  onToggleFavorite: (productId: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  lang,
  isFavorite,
  onSelect,
  onToggleFavorite,
}) => {
  const [imgError, setImgError] = useState(false);
  const t = UI_TEXT[lang];
  const discount = getDiscountPercent(product.priceIqd, product.oldPriceIqd);
  const title = lang === 'ar' ? product.nameAr : product.nameEn;
  const catLabel =
    lang === 'ar'
      ? CATEGORY_LABELS[product.category].ar
      : CATEGORY_LABELS[product.category].en;

  return (
    <article className="group flex flex-col bg-white rounded-2xl overflow-hidden transition-transform duration-200 hover:-translate-y-0.5">
      {/* Media Container (3:4 Luxury Ratio) */}
      <div className="relative aspect-[3/4] w-full bg-[#F6F4EF] rounded-2xl overflow-hidden shadow-[0_6px_22px_-12px_rgba(17,17,17,0.12)]">
        <button
          type="button"
          onClick={() => onSelect(product.id)}
          className="w-full h-full block cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A152]"
          aria-label={title}
        >
          {!imgError && product.images[0] ? (
            <img
              src={product.images[0]}
              alt={title}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              style={{ objectPosition: product.imagePosition || 'center center' }}
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-4 bg-gradient-to-br from-[#F7F5F0] to-[#EAE5DA] text-center">
              <Sparkles className="w-6 h-6 text-[#8E6D28] mb-2 opacity-70" />
              <span className="font-editorial text-lg font-semibold text-[#111111]">
                ATHAR
              </span>
              <span className="text-xs text-[#5A5853] mt-1 line-clamp-2">{title}</span>
            </div>
          )}
        </button>

        {/* Single Clean Discount or New Tag (max 1 tag per card) */}
        {discount > 0 ? (
          <span className="absolute top-2.5 start-2.5 px-2.5 py-1 rounded-md bg-[#111111] text-[#C6A152] text-[11px] font-bold tabular-nums pointer-events-none">
            -{discount}%
          </span>
        ) : product.isNewArrival ? (
          <span className="absolute top-2.5 start-2.5 px-2.5 py-1 rounded-md bg-white/92 backdrop-blur-xs text-[#111111] text-[10px] font-bold pointer-events-none">
            {t.newArrivals}
          </span>
        ) : null}

        {/* Favorite Button (44px accessible touch zone via padding) */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(product.id);
          }}
          aria-label={isFavorite ? t.removeFromFavorites : t.addToFavorites}
          className="absolute top-1.5 end-1.5 w-10 h-10 rounded-full bg-white/85 backdrop-blur-xs flex items-center justify-center text-[#111111] hover:bg-white transition-colors shadow-xs cursor-pointer"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isFavorite ? 'fill-[#C6A152] text-[#C6A152]' : 'text-[#111111]'
            }`}
          />
        </button>
      </div>

      {/* Product Info */}
      <button
        type="button"
        onClick={() => onSelect(product.id)}
        className="pt-3 pb-1 px-0.5 text-start flex flex-col gap-1 cursor-pointer focus-visible:outline-none"
      >
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-semibold text-[#78746D] truncate">
            {catLabel}
          </span>
          {/* Subtle color swatch dots */}
          {product.colors.length > 0 && (
            <div className="flex items-center gap-1 shrink-0" aria-hidden="true">
              {product.colors.slice(0, 3).map((c) => (
                <span
                  key={c.id}
                  className="w-2.5 h-2.5 rounded-full border border-black/15"
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          )}
        </div>

        <h3 className="text-sm font-semibold text-[#111111] leading-snug line-clamp-1">
          {title}
        </h3>

        <div className="flex items-baseline gap-2 flex-wrap">
          <span className="text-sm font-bold text-[#111111] tabular-nums">
            {formatIqd(product.priceIqd, lang)}
          </span>
          {product.oldPriceIqd && product.oldPriceIqd > product.priceIqd && (
            <span className="text-xs text-[#8C8880] line-through tabular-nums">
              {formatIqd(product.oldPriceIqd, lang)}
            </span>
          )}
        </div>
      </button>
    </article>
  );
};
