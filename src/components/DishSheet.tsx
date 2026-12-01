import { useEffect, useState } from 'react';
import { Check, Minus, Plus, X, Clock, Flame } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Dish } from '../types/restaurant';
import { formatIQD } from '../utils/restaurantStorage';
import { DishPhoto } from './DishPhoto';

interface DishSheetProps {
  dish: Dish | null;
  onClose: () => void;
  onAddToCart: (
    dish: Dish,
    sizeId: string,
    extraIds: string[],
    quantity: number
  ) => void;
}

export function DishSheet({ dish, onClose, onAddToCart }: DishSheetProps) {
  const [selectedSizeId, setSelectedSizeId] = useState<string>('');
  const [selectedExtraIds, setSelectedExtraIds] = useState<string[]>([]);
  const [quantity, setQuantity] = useState<number>(1);

  useEffect(() => {
    if (dish) {
      setSelectedSizeId(dish.sizes[0]?.id || '');
      setSelectedExtraIds([]);
      setQuantity(1);
    }
  }, [dish]);

  useEffect(() => {
    if (!dish) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [dish, onClose]);

  const toggleExtra = (extraId: string) => {
    setSelectedExtraIds((prev) =>
      prev.includes(extraId)
        ? prev.filter((id) => id !== extraId)
        : [...prev, extraId]
    );
  };

  return (
    <AnimatePresence>
      {dish && (
        <motion.div
          key="dish-sheet-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="dish-sheet-title"
        >
          {(() => {
            const selectedSize =
              dish.sizes.find((s) => s.id === selectedSizeId) || dish.sizes[0];
            const extrasTotal = dish.extras
              .filter((ex) => selectedExtraIds.includes(ex.id))
              .reduce((sum, ex) => sum + ex.price, 0);
            const unitPrice =
              dish.basePrice + (selectedSize?.priceDelta || 0) + extrasTotal;
            const totalPrice = unitPrice * quantity;

            const handleConfirm = () => {
              onAddToCart(dish, selectedSize.id, selectedExtraIds, quantity);
              onClose();
            };

            return (
              <motion.div
                key="dish-sheet-panel"
                initial={{ opacity: 0, y: 36 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 28 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="w-full sm:max-w-lg max-h-[90vh] bg-[#141311] border-t sm:border border-white/10 rounded-t-3xl sm:rounded-3xl flex flex-col overflow-hidden shadow-2xl shadow-black/80"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Photo Hero Header */}
                <div className="relative h-56 w-full shrink-0">
                  <DishPhoto
                    src={dish.imageUrl}
                    alt={dish.name}
                    fallbackGradient={dish.fallbackGradient}
                    priority
                    className="w-full h-full"
                    overlayClassName="bg-gradient-to-t from-[#141311] via-[#0e0e0e]/30 to-black/35"
                  />

                  <div className="absolute top-3 inset-x-0 flex justify-center pointer-events-none">
                    <div className="w-10 h-1.5 rounded-full bg-white/40" />
                  </div>

                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="إغلاق"
                    className="absolute left-4 top-3.5 min-w-[40px] min-h-[40px] rounded-full bg-[#0e0e0e]/65 backdrop-blur-md border border-white/15 hover:bg-[#0e0e0e]/90 flex items-center justify-center text-[#F6F1E7] transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Scrollable body */}
                <div className="flex-1 overflow-y-auto px-5 sm:px-6 pb-6 -mt-4 relative z-10 space-y-5">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h2
                        id="dish-sheet-title"
                        className="text-xl font-extrabold text-[#F6F1E7] leading-snug"
                      >
                        {dish.name}
                      </h2>
                      <span className="text-lg font-extrabold text-[#d9a441] tabular-nums shrink-0">
                        {formatIQD(dish.basePrice)}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 text-xs text-[#7F776B] mt-1.5 tabular-nums">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#d9a441]" />
                        {dish.prepMinutes} دقيقة
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="flex items-center gap-1">
                        <Flame className="w-3.5 h-3.5 text-[#d9a441]" />
                        {dish.calories} سعرة حرارية
                      </span>
                    </div>

                    <p className="text-sm text-[#B5ACA0] leading-relaxed mt-3">
                      {dish.description}
                    </p>
                  </div>

                  {/* Size options */}
                  <div className="space-y-2.5">
                    <h3 className="text-sm font-bold text-[#F6F1E7]">
                      خيارات الحجم
                    </h3>
                    <div className="space-y-2">
                      {dish.sizes.map((size) => {
                        const isSelected = selectedSize?.id === size.id;
                        return (
                          <button
                            key={size.id}
                            type="button"
                            onClick={() => setSelectedSizeId(size.id)}
                            className={`w-full min-h-[48px] px-4 py-3 rounded-xl border flex items-center justify-between text-right transition-all cursor-pointer ${
                              isSelected
                                ? 'bg-[#d9a441]/15 border-[#d9a441] text-[#F6F1E7]'
                                : 'bg-[#1B1916] border-white/[0.07] text-[#B5ACA0] hover:border-white/20'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <span
                                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                                  isSelected
                                    ? 'border-[#d9a441]'
                                    : 'border-[#7F776B]'
                                }`}
                              >
                                {isSelected && (
                                  <span className="w-2.5 h-2.5 rounded-full bg-[#d9a441]" />
                                )}
                              </span>
                              <span className="text-sm font-semibold">
                                {size.label}
                              </span>
                            </div>
                            <span className="text-xs font-bold tabular-nums text-[#d9a441]">
                              {size.priceDelta === 0
                                ? 'السعر الأساسي'
                                : `+${formatIQD(size.priceDelta)}`}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Extras checkboxes */}
                  <div className="space-y-2.5">
                    <h3 className="text-sm font-bold text-[#F6F1E7]">
                      إضافات اختيارية
                    </h3>
                    <div className="space-y-2">
                      {dish.extras.map((extra) => {
                        const checked = selectedExtraIds.includes(extra.id);
                        return (
                          <button
                            key={extra.id}
                            type="button"
                            onClick={() => toggleExtra(extra.id)}
                            role="checkbox"
                            aria-checked={checked}
                            className={`w-full min-h-[48px] px-4 py-3 rounded-xl border flex items-center justify-between text-right transition-all cursor-pointer ${
                              checked
                                ? 'bg-[#d9a441]/15 border-[#d9a441] text-[#F6F1E7]'
                                : 'bg-[#1B1916] border-white/[0.07] text-[#B5ACA0] hover:border-white/20'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <span
                                className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${
                                  checked
                                    ? 'bg-[#d9a441] border-[#d9a441] text-[#0e0e0e]'
                                    : 'border-[#7F776B] bg-transparent'
                                }`}
                              >
                                {checked && (
                                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                                )}
                              </span>
                              <span className="text-sm font-semibold">
                                {extra.label}
                              </span>
                            </div>
                            <span className="text-xs font-bold tabular-nums text-[#d9a441]">
                              {extra.price === 0
                                ? 'مجاناً'
                                : `+${formatIQD(extra.price)}`}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Sticky bottom stepper & CTA */}
                <div className="p-4 sm:px-6 bg-[#100f0d] border-t border-white/[0.08] flex items-center gap-3 shrink-0 pb-safe">
                  <div className="flex items-center bg-[#1B1916] border border-white/10 rounded-xl p-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="تقليل الكمية"
                      className="w-10 h-10 rounded-lg flex items-center justify-center text-[#F6F1E7] hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-8 text-center text-sm font-extrabold text-[#F6F1E7] tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                      aria-label="زيادة الكمية"
                      className="w-10 h-10 rounded-lg flex items-center justify-center text-[#F6F1E7] hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleConfirm}
                    className="flex-1 min-h-[48px] px-4 py-3 rounded-xl bg-[#d9a441] hover:bg-[#e5b454] active:scale-[0.98] text-[#0e0e0e] font-extrabold text-sm flex items-center justify-between transition-all shadow-lg shadow-[#d9a441]/15 cursor-pointer"
                  >
                    <span>أضف للسلة</span>
                    <span className="tabular-nums">{formatIQD(totalPrice)}</span>
                  </button>
                </div>
              </motion.div>
            );
          })()}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
