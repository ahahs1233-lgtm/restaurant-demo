import React, { useMemo, useState } from 'react';
import { ArrowUpDown, SlidersHorizontal, X } from 'lucide-react';
import { CategoryId, Language, Product, SortOption } from '../types/store';
import { CATEGORY_LABELS, UI_TEXT } from '../data/translations';
import { ProductCard } from './ProductCard';

interface CategoriesViewProps {
  lang: Language;
  products: Product[];
  favorites: string[];
  activeCategory: CategoryId;
  offersOnly: boolean;
  onCategoryChange: (cat: CategoryId) => void;
  onOffersOnlyChange: (val: boolean) => void;
  onSelectProduct: (productId: string) => void;
  onToggleFavorite: (productId: string) => void;
}

type PriceFilter = 'all' | 'under100' | '100to200' | 'over200';

const CATEGORIES_ORDER: CategoryId[] = [
  'all',
  'women',
  'men',
  'kids',
  'shoes',
  'accessories',
];

export const CategoriesView: React.FC<CategoriesViewProps> = ({
  lang,
  products,
  favorites,
  activeCategory,
  offersOnly,
  onCategoryChange,
  onOffersOnlyChange,
  onSelectProduct,
  onToggleFavorite,
}) => {
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [selectedSize, setSelectedSize] = useState<string>('all');
  const [selectedColorId, setSelectedColorId] = useState<string>('all');
  const [priceFilter, setPriceFilter] = useState<PriceFilter>('all');
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);

  const t = UI_TEXT[lang];

  // Collect available sizes and colors in current category
  const { availableSizes, availableColors } = useMemo(() => {
    const base =
      activeCategory === 'all'
        ? products
        : products.filter((p) => p.category === activeCategory);
    const sizeSet = new Set<string>();
    const colorMap = new Map<string, { id: string; hex: string; name: string }>();

    base.forEach((p) => {
      p.sizes.forEach((s) => sizeSet.add(s));
      p.colors.forEach((c) => {
        if (!colorMap.has(c.id)) {
          colorMap.set(c.id, {
            id: c.id,
            hex: c.hex,
            name: lang === 'ar' ? c.nameAr : c.nameEn,
          });
        }
      });
    });

    return {
      availableSizes: Array.from(sizeSet),
      availableColors: Array.from(colorMap.values()),
    };
  }, [products, activeCategory, lang]);

  const filteredProducts = useMemo(() => {
    let list = [...products];

    if (activeCategory !== 'all') {
      list = list.filter((p) => p.category === activeCategory);
    }

    if (offersOnly) {
      list = list.filter(
        (p) => p.isSpecialOffer || (p.oldPriceIqd && p.oldPriceIqd > p.priceIqd)
      );
    }

    if (selectedSize !== 'all') {
      list = list.filter((p) => p.sizes.includes(selectedSize));
    }

    if (selectedColorId !== 'all') {
      list = list.filter((p) => p.colors.some((c) => c.id === selectedColorId));
    }

    if (priceFilter === 'under100') {
      list = list.filter((p) => p.priceIqd < 100000);
    } else if (priceFilter === '100to200') {
      list = list.filter((p) => p.priceIqd >= 100000 && p.priceIqd <= 200000);
    } else if (priceFilter === 'over200') {
      list = list.filter((p) => p.priceIqd > 200000);
    }

    if (sortBy === 'newest') {
      list.sort((a, b) => b.createdAt - a.createdAt);
    } else if (sortBy === 'price-asc') {
      list.sort((a, b) => a.priceIqd - b.priceIqd);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.priceIqd - a.priceIqd);
    }

    return list;
  }, [
    products,
    activeCategory,
    offersOnly,
    selectedSize,
    selectedColorId,
    priceFilter,
    sortBy,
  ]);

  const activeFiltersCount =
    (selectedSize !== 'all' ? 1 : 0) +
    (selectedColorId !== 'all' ? 1 : 0) +
    (priceFilter !== 'all' ? 1 : 0) +
    (offersOnly ? 1 : 0);

  const resetAllFilters = () => {
    setSelectedSize('all');
    setSelectedColorId('all');
    setPriceFilter('all');
    onOffersOnlyChange(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 pt-4 pb-24 lg:pb-16">
      {/* Category Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 border-b border-[#EFECE4]">
        {CATEGORIES_ORDER.map((catId) => {
          const isActive = activeCategory === catId;
          const label =
            lang === 'ar'
              ? CATEGORY_LABELS[catId].ar
              : CATEGORY_LABELS[catId].en;
          return (
            <button
              key={catId}
              type="button"
              onClick={() => {
                onCategoryChange(catId);
                setSelectedSize('all');
                setSelectedColorId('all');
              }}
              className={`px-4 h-10 rounded-full text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#111111] text-white'
                  : 'bg-[#F6F4EF] text-[#5A5853] hover:text-[#111111]'
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* Filter & Sort Toolbar */}
      <div className="py-4 flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#6B675E] tabular-nums">
          <span>
            {filteredProducts.length} {t.itemsCount}
          </span>
          {offersOnly && (
            <>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => onOffersOnlyChange(false)}
                className="text-[#8E6D28] font-bold hover:underline cursor-pointer"
              >
                {t.specialOffers} ×
              </button>
            </>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setFilterDrawerOpen(true)}
            className={`h-10 px-3.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
              activeFiltersCount > 0
                ? 'border-[#111111] bg-[#111111] text-white'
                : 'border-[#E6E2DA] bg-white text-[#111111] hover:border-[#111111]'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>{t.filters}</span>
            {activeFiltersCount > 0 && (
              <span className="px-1.5 py-0.5 rounded-full bg-[#C6A152] text-[#111111] text-[10px] tabular-nums">
                {activeFiltersCount}
              </span>
            )}
          </button>

          <div className="relative flex items-center">
            <ArrowUpDown className="w-3.5 h-3.5 text-[#5A5853] absolute start-3 pointer-events-none" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label={t.sortBy}
              className="h-10 ps-8 pe-3 rounded-xl border border-[#E6E2DA] bg-white text-xs font-bold text-[#111111] outline-none focus:border-[#C6A152] cursor-pointer"
            >
              <option value="newest">{t.sortNewest}</option>
              <option value="price-asc">{t.sortPriceAsc}</option>
              <option value="price-desc">{t.sortPriceDesc}</option>
            </select>
          </div>
        </div>
      </div>

      {/* 2-Column Mobile / 4-Column Desktop Grid */}
      {filteredProducts.length === 0 ? (
        <div className="py-16 text-center bg-[#FAF9F6] rounded-3xl border border-[#EFECE4] px-4">
          <p className="text-base font-bold text-[#111111] mb-2">
            {t.noFilteredProducts}
          </p>
          <button
            type="button"
            onClick={resetAllFilters}
            className="mt-3 px-6 h-11 rounded-xl bg-[#111111] text-white text-sm font-bold cursor-pointer"
          >
            {t.resetFilters}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
          {filteredProducts.map((p) => (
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
      )}

      {/* Filter Bottom Sheet / Modal */}
      {filterDrawerOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-xs"
          onClick={() => setFilterDrawerOpen(false)}
        >
          <div
            className="w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl p-6 max-h-[85vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-10 h-1 bg-[#DEDAD0] rounded-full mx-auto mb-4 sm:hidden" />
            <div className="flex items-center justify-between pb-4 border-b border-[#EFECE4]">
              <h3 className="text-lg font-extrabold text-[#111111]">{t.filters}</h3>
              <button
                type="button"
                onClick={() => setFilterDrawerOpen(false)}
                className="w-9 h-9 rounded-full bg-[#F6F4EF] flex items-center justify-center text-[#111111] cursor-pointer"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="py-5 space-y-6">
              {/* Size Filter */}
              <div>
                <h4 className="text-xs font-bold text-[#6B675E] mb-3">{t.size}</h4>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedSize('all')}
                    className={`min-w-[44px] h-10 px-3 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                      selectedSize === 'all'
                        ? 'bg-[#111111] text-white border-[#111111]'
                        : 'bg-white text-[#111111] border-[#E6E2DA]'
                    }`}
                  >
                    {CATEGORY_LABELS.all[lang]}
                  </button>
                  {availableSizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[44px] h-10 px-3 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                        selectedSize === size
                          ? 'bg-[#111111] text-white border-[#111111]'
                          : 'bg-white text-[#111111] border-[#E6E2DA]'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Filter */}
              <div>
                <h4 className="text-xs font-bold text-[#6B675E] mb-3">{t.color}</h4>
                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => setSelectedColorId('all')}
                    className={`h-10 px-3.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                      selectedColorId === 'all'
                        ? 'bg-[#111111] text-white border-[#111111]'
                        : 'bg-white text-[#111111] border-[#E6E2DA]'
                    }`}
                  >
                    {CATEGORY_LABELS.all[lang]}
                  </button>
                  {availableColors.map((col) => (
                    <button
                      key={col.id}
                      type="button"
                      onClick={() => setSelectedColorId(col.id)}
                      className={`h-10 px-3 rounded-xl text-xs font-semibold border flex items-center gap-2 transition-colors cursor-pointer ${
                        selectedColorId === col.id
                          ? 'border-[#111111] bg-[#FAF8F3] text-[#111111]'
                          : 'border-[#E6E2DA] bg-white text-[#5A5853]'
                      }`}
                    >
                      <span
                        className="w-4 h-4 rounded-full border border-black/15"
                        style={{ backgroundColor: col.hex }}
                      />
                      <span>{col.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range Filter */}
              <div>
                <h4 className="text-xs font-bold text-[#6B675E] mb-3">
                  {t.priceRange}
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  {(
                    [
                      { id: 'all', label: t.allPrices },
                      { id: 'under100', label: t.under100k },
                      { id: '100to200', label: t.from100kTo200k },
                      { id: 'over200', label: t.over200k },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setPriceFilter(opt.id)}
                      className={`h-11 px-3 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                        priceFilter === opt.id
                          ? 'bg-[#111111] text-white border-[#111111]'
                          : 'bg-white text-[#111111] border-[#E6E2DA]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Special Offers Toggle */}
              <div className="flex items-center justify-between pt-2">
                <span className="text-sm font-bold text-[#111111]">
                  {t.specialOffers}
                </span>
                <button
                  type="button"
                  onClick={() => onOffersOnlyChange(!offersOnly)}
                  className={`w-12 h-7 rounded-full transition-colors p-1 cursor-pointer ${
                    offersOnly ? 'bg-[#C6A152]' : 'bg-[#E6E2DA]'
                  }`}
                  aria-pressed={offersOnly}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
                      offersOnly
                        ? lang === 'ar'
                          ? '-translate-x-5'
                          : 'translate-x-5'
                        : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            </div>

            <div className="pt-4 border-t border-[#EFECE4] flex items-center gap-3">
              <button
                type="button"
                onClick={resetAllFilters}
                className="flex-1 h-12 rounded-xl border border-[#E6E2DA] text-sm font-bold text-[#111111] cursor-pointer"
              >
                {t.resetFilters}
              </button>
              <button
                type="button"
                onClick={() => setFilterDrawerOpen(false)}
                className="flex-1 h-12 rounded-xl bg-[#111111] text-white text-sm font-bold cursor-pointer"
              >
                {t.applyFilters}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
