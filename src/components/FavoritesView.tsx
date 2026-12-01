import React from 'react';
import { Heart } from 'lucide-react';
import { Language, Product } from '../types/store';
import { UI_TEXT } from '../data/translations';
import { ProductCard } from './ProductCard';

interface FavoritesViewProps {
  lang: Language;
  products: Product[];
  favorites: string[];
  onSelectProduct: (productId: string) => void;
  onToggleFavorite: (productId: string) => void;
  onBrowse: () => void;
}

export const FavoritesView: React.FC<FavoritesViewProps> = ({
  lang,
  products,
  favorites,
  onSelectProduct,
  onToggleFavorite,
  onBrowse,
}) => {
  const t = UI_TEXT[lang];
  const favProducts = products.filter((p) => favorites.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 pt-6 pb-28 lg:pb-16">
      <div className="flex items-baseline justify-between mb-6">
        <h1 className="text-2xl font-extrabold text-[#111111]">{t.favorites}</h1>
        <span className="text-xs font-semibold text-[#78746D] tabular-nums">
          {favProducts.length} {t.itemsCount}
        </span>
      </div>

      {favProducts.length === 0 ? (
        <div className="max-w-md mx-auto py-14 text-center">
          <div className="w-16 h-16 rounded-2xl bg-[#FAF8F3] border border-[#EAE5DA] flex items-center justify-center mx-auto mb-5">
            <Heart className="w-7 h-7 text-[#8E6D28]" />
          </div>
          <h2 className="text-lg font-extrabold text-[#111111]">
            {t.favoritesEmptyTitle}
          </h2>
          <p className="text-sm text-[#5A5853] mt-2 leading-relaxed">
            {t.favoritesEmptyDesc}
          </p>
          <button
            type="button"
            onClick={onBrowse}
            className="mt-6 px-7 h-12 rounded-2xl bg-[#111111] text-white text-sm font-bold cursor-pointer"
          >
            {t.browseCollection}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
          {favProducts.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              lang={lang}
              isFavorite={true}
              onSelect={onSelectProduct}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      )}
    </div>
  );
};
