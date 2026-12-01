import { Search, X } from 'lucide-react';
import { CATEGORIES, DISHES } from '../data/menuData';
import { CategoryId, Dish } from '../types/restaurant';
import { DishCard } from './DishCard';

interface MenuViewProps {
  selectedCategory: CategoryId;
  searchQuery: string;
  onCategoryChange: (category: CategoryId) => void;
  onSearchChange: (query: string) => void;
  onOpenSheet: (dish: Dish) => void;
  onQuickAdd: (dish: Dish) => void;
}

export function MenuView({
  selectedCategory,
  searchQuery,
  onCategoryChange,
  onSearchChange,
  onOpenSheet,
  onQuickAdd,
}: MenuViewProps) {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredDishes = DISHES.filter((dish) => {
    const matchesCategory =
      selectedCategory === 'all' || dish.category === selectedCategory;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    return (
      dish.name.toLowerCase().includes(normalizedQuery) ||
      dish.description.toLowerCase().includes(normalizedQuery)
    );
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-8 space-y-6">
      <div className="space-y-4">
        <div className="flex items-end justify-between gap-3">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-[#F6F1E7]">
              قائمة الطعام
            </h1>
            <p className="text-xs text-[#B5ACA0] mt-1">
              اضغط على أي طبق لتخصيص الحجم والإضافات
            </p>
          </div>
          <span className="text-xs text-[#7F776B] tabular-nums">
            {filteredDishes.length} طبق
          </span>
        </div>

        {/* Search Input */}
        <div className="relative">
          <Search className="w-4 h-4 text-[#7F776B] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="ابحث عن كباب، برغر، دولمة، برياني، كنافة..."
            aria-label="ابحث في القائمة"
            className="w-full min-h-[48px] pr-11 pl-11 py-3 rounded-2xl bg-[#161513] border border-white/[0.08] text-sm text-[#F6F1E7] placeholder:text-[#7F776B] focus:outline-none focus:border-[#d9a441] transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="مسح البحث"
              className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg flex items-center justify-center text-[#7F776B] hover:text-[#F6F1E7] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Category Filter Chips */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 sm:mx-0 sm:px-0">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onCategoryChange(cat.id)}
                className={`min-h-[42px] px-4 py-2 rounded-2xl text-xs font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer border ${
                  active
                    ? 'bg-[#d9a441] text-[#0e0e0e] border-[#d9a441] shadow-md shadow-[#d9a441]/15'
                    : 'bg-[#161513] text-[#F6F1E7] border-white/[0.08] hover:border-[#d9a441]/40'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Dish Grid or Empty Search State */}
      {filteredDishes.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredDishes.map((dish, idx) => (
            <DishCard
              key={dish.id}
              dish={dish}
              index={idx}
              onOpenSheet={onOpenSheet}
              onQuickAdd={onQuickAdd}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl bg-[#161513] border border-white/[0.08] p-10 text-center space-y-3">
          <p className="text-base font-bold text-[#F6F1E7]">
            لم نجد أطباقاً مطابقة لبحثك
          </p>
          <p className="text-xs text-[#7F776B]">
            جرّب البحث بكلمة أخرى أو تصفح جميع الأقسام.
          </p>
          <button
            type="button"
            onClick={() => {
              onSearchChange('');
              onCategoryChange('all');
            }}
            className="min-h-[44px] px-6 py-2.5 rounded-xl bg-[#d9a441] text-[#0e0e0e] text-xs font-extrabold hover:bg-[#e5b454] transition-colors cursor-pointer"
          >
            إظهار كل الأطباق
          </button>
        </div>
      )}
    </div>
  );
}
