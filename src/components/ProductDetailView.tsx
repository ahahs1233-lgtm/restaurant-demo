import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Heart,
  Minus,
  Plus,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import { Language, Product } from '../types/store';
import { CATEGORY_LABELS, UI_TEXT } from '../data/translations';
import { formatIqd, getDiscountPercent } from '../utils/storage';
import { ProductCard } from './ProductCard';

interface ProductDetailViewProps {
  product: Product;
  allProducts: Product[];
  favorites: string[];
  lang: Language;
  isFavorite: boolean;
  onBack: () => void;
  onAddToCart: (productId: string, size: string, colorId: string, qty: number) => void;
  onToggleFavorite: (productId: string) => void;
  onSelectProduct: (productId: string) => void;
}

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({
  product,
  allProducts,
  favorites,
  lang,
  isFavorite,
  onBack,
  onAddToCart,
  onToggleFavorite,
  onSelectProduct,
}) => {
  const [imgIdx, setImgIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || 'M');
  const [selectedColorId, setSelectedColorId] = useState(
    product.colors[0]?.id || 'black'
  );
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const t = UI_TEXT[lang];

  useEffect(() => {
    setImgIdx(0);
    setSelectedSize(product.sizes[0] || 'M');
    setSelectedColorId(product.colors[0]?.id || 'black');
    setQuantity(1);
    setJustAdded(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product]);

  const gallery =
    product.images.length > 0
      ? product.images
      : ['/src/assets/images/product_women_coat_1796109932753.jpg'];

  const discount = getDiscountPercent(product.priceIqd, product.oldPriceIqd);
  const title = lang === 'ar' ? product.nameAr : product.nameEn;
  const description = lang === 'ar' ? product.descriptionAr : product.descriptionEn;
  const fabric = lang === 'ar' ? product.fabricAr : product.fabricEn;
  const catLabel =
    lang === 'ar'
      ? CATEGORY_LABELS[product.category].ar
      : CATEGORY_LABELS[product.category].en;

  const activeColor =
    product.colors.find((c) => c.id === selectedColorId) || product.colors[0];

  const related = allProducts
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 4);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || gallery.length <= 1) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(diff) > 40) {
      const next =
        (lang === 'ar' ? diff > 0 : diff < 0)
          ? (imgIdx + 1) % gallery.length
          : (imgIdx - 1 + gallery.length) % gallery.length;
      setImgIdx(next);
    }
    touchStartX.current = null;
  };

  const handleAdd = () => {
    onAddToCart(product.id, selectedSize, selectedColorId, quantity);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 pt-4 pb-28 lg:pb-16">
      {/* Back Row */}
      <div className="mb-4 flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 h-10 px-3 rounded-xl bg-[#F6F4EF] hover:bg-[#EAE5DA] text-xs font-bold text-[#111111] transition-colors cursor-pointer"
        >
          {lang === 'ar' ? (
            <ArrowRight className="w-4 h-4" />
          ) : (
            <ArrowLeft className="w-4 h-4" />
          )}
          <span>{catLabel}</span>
        </button>
        <span className="text-xs font-medium text-[#78746D] tabular-nums">
          {product.sku}
        </span>
      </div>

      {/* Main 2-Column Split on Desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Swipeable Image Gallery */}
        <div className="lg:col-span-7 space-y-3">
          <div
            className="relative aspect-[3/4] sm:aspect-[4/5] w-full bg-[#F6F4EF] rounded-3xl overflow-hidden shadow-sm select-none"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <img
              src={gallery[imgIdx]}
              alt={title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-opacity duration-300"
              style={{
                objectPosition:
                  imgIdx === 0 ? product.imagePosition || 'center center' : 'center center',
              }}
            />

            {discount > 0 && (
              <span className="absolute top-4 start-4 px-3 py-1.5 rounded-lg bg-[#111111] text-[#C6A152] text-xs font-extrabold tabular-nums">
                -{discount}% {t.off}
              </span>
            )}

            {gallery.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setImgIdx((prev) => (prev - 1 + gallery.length) % gallery.length)
                  }
                  aria-label="Previous image"
                  className="absolute top-1/2 -translate-y-1/2 start-3 w-10 h-10 rounded-full bg-white/85 backdrop-blur-xs text-[#111111] flex items-center justify-center shadow-sm cursor-pointer"
                >
                  {lang === 'ar' ? (
                    <ChevronRight className="w-5 h-5" />
                  ) : (
                    <ChevronLeft className="w-5 h-5" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setImgIdx((prev) => (prev + 1) % gallery.length)}
                  aria-label="Next image"
                  className="absolute top-1/2 -translate-y-1/2 end-3 w-10 h-10 rounded-full bg-white/85 backdrop-blur-xs text-[#111111] flex items-center justify-center shadow-sm cursor-pointer"
                >
                  {lang === 'ar' ? (
                    <ChevronLeft className="w-5 h-5" />
                  ) : (
                    <ChevronRight className="w-5 h-5" />
                  )}
                </button>
              </>
            )}

            {/* Gallery Dots */}
            {gallery.length > 1 && (
              <div className="absolute bottom-4 inset-x-0 flex items-center justify-center gap-1.5">
                {gallery.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setImgIdx(idx)}
                    aria-label={`Image ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      idx === imgIdx ? 'w-6 bg-[#111111]' : 'w-2 bg-black/25'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>

          {gallery.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto no-scrollbar">
              {gallery.map((src, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setImgIdx(idx)}
                  className={`w-16 h-20 rounded-xl overflow-hidden border-2 shrink-0 transition-all cursor-pointer ${
                    idx === imgIdx
                      ? 'border-[#111111]'
                      : 'border-transparent opacity-65 hover:opacity-100'
                  }`}
                >
                  <img
                    src={src}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Contiguous Purchase Module */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#8E6D28] mb-1.5">
              <span>{catLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{product.sku}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#111111] leading-snug">
              {title}
            </h1>

            <div className="mt-3 flex items-baseline gap-3 flex-wrap">
              <span className="text-2xl font-extrabold text-[#111111] tabular-nums">
                {formatIqd(product.priceIqd, lang)}
              </span>
              {product.oldPriceIqd && product.oldPriceIqd > product.priceIqd && (
                <span className="text-base text-[#8C8880] line-through tabular-nums">
                  {formatIqd(product.oldPriceIqd, lang)}
                </span>
              )}
            </div>
          </div>

          <div className="h-[1px] bg-[#EFECE4]" />

          {/* Color Swatches */}
          {product.colors.length > 0 && (
            <div>
              <div className="flex items-center justify-between text-xs mb-2.5">
                <span className="font-bold text-[#5A5853]">{t.color}</span>
                <span className="font-bold text-[#111111]">
                  {activeColor
                    ? lang === 'ar'
                      ? activeColor.nameAr
                      : activeColor.nameEn
                    : ''}
                </span>
              </div>
              <div className="flex items-center gap-3 flex-wrap">
                {product.colors.map((c) => {
                  const isSelected = c.id === selectedColorId;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setSelectedColorId(c.id)}
                      aria-label={lang === 'ar' ? c.nameAr : c.nameEn}
                      className={`w-10 h-10 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                        isSelected
                          ? 'ring-2 ring-[#111111] ring-offset-2'
                          : 'ring-1 ring-black/15 hover:scale-105'
                      }`}
                      style={{ backgroundColor: c.hex }}
                    />
                  );
                })}
              </div>
            </div>
          )}

          {/* Size Selector */}
          <div>
            <span className="block text-xs font-bold text-[#5A5853] mb-2.5">
              {t.size}
            </span>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => {
                const isSelected = size === selectedSize;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[52px] h-11 px-4 rounded-xl text-sm font-bold border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#111111] text-white border-[#111111]'
                        : 'bg-white text-[#111111] border-[#E6E2DA] hover:border-[#111111]'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity & Actions */}
          <div className="space-y-3 pt-1">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#5A5853]">{t.quantity}</span>
              <div className="inline-flex items-center border border-[#E6E2DA] rounded-xl h-11 bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-11 h-full flex items-center justify-center text-[#111111] hover:bg-[#F6F4EF] rounded-s-xl cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-10 text-center text-sm font-bold tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="w-11 h-full flex items-center justify-center text-[#111111] hover:bg-[#F6F4EF] rounded-e-xl cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleAdd}
                className={`flex-1 h-13 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                  justAdded
                    ? 'bg-[#8E6D28] text-white'
                    : 'bg-[#111111] text-white hover:bg-[#242424]'
                }`}
              >
                {justAdded ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>{t.addedToCart}</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    <span>{t.addToCart}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => onToggleFavorite(product.id)}
                aria-label={
                  isFavorite ? t.removeFromFavorites : t.addToFavorites
                }
                className="w-13 h-13 rounded-2xl border border-[#E6E2DA] bg-white hover:border-[#111111] flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <Heart
                  className={`w-5 h-5 ${
                    isFavorite
                      ? 'fill-[#C6A152] text-[#C6A152]'
                      : 'text-[#111111]'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Delivery Assurance */}
          <div className="p-4 rounded-2xl bg-[#FAF8F3] border border-[#EAE5DA] flex items-start gap-3">
            <Truck className="w-5 h-5 text-[#8E6D28] shrink-0 mt-0.5" />
            <p className="text-xs font-medium text-[#5A5853] leading-relaxed">
              {t.deliveryInfo}
            </p>
          </div>

          {/* Description & Fabric */}
          <div className="space-y-4 pt-2 border-t border-[#EFECE4]">
            <div>
              <h2 className="text-sm font-extrabold text-[#111111] mb-1.5">
                {t.description}
              </h2>
              <p className="text-sm text-[#5A5853] leading-relaxed">{description}</p>
            </div>
            <div>
              <h3 className="text-xs font-bold text-[#8E6D28] mb-1">
                {t.fabricAndCare}
              </h3>
              <p className="text-xs text-[#5A5853] leading-relaxed">{fabric}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-14 pt-10 border-t border-[#EFECE4]">
          <h2 className="text-lg sm:text-xl font-extrabold text-[#111111] mb-5">
            {t.relatedProducts}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
            {related.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                lang={lang}
                isFavorite={favorites.includes(p.id)}
                onSelect={onSelectProduct}
                onToggleFavorite={onToggleFavorite}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
