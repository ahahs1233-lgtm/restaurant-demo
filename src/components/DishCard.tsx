import { Plus } from 'lucide-react';
import { motion } from 'motion/react';
import { Dish } from '../types/restaurant';
import { formatIQD } from '../utils/restaurantStorage';
import { DishPhoto } from './DishPhoto';

interface DishCardProps {
  dish: Dish;
  variant?: 'grid' | 'carousel';
  index?: number;
  onOpenSheet: (dish: Dish) => void;
  onQuickAdd: (dish: Dish) => void;
}

export function DishCard({
  dish,
  variant = 'grid',
  index = 0,
  onOpenSheet,
  onQuickAdd,
}: DishCardProps) {
  if (variant === 'carousel') {
    return (
      <motion.article
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: 0.45,
          delay: Math.min(index * 0.06, 0.25),
          ease: [0.16, 1, 0.3, 1],
        }}
        onClick={() => onOpenSheet(dish)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onOpenSheet(dish);
          }
        }}
        className="group relative shrink-0 w-[276px] sm:w-[300px] snap-start rounded-3xl bg-[#161513] border border-white/[0.08] overflow-hidden shadow-xl shadow-black/40 hover:border-[#d9a441]/40 transition-colors duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#d9a441]"
      >
        <div className="relative h-64 w-full overflow-hidden">
          <DishPhoto
            src={dish.imageUrl}
            alt={dish.name}
            fallbackGradient={dish.fallbackGradient}
            className="w-full h-full"
            imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
            overlayClassName="bg-gradient-to-t from-[#0e0e0e] via-[#0e0e0e]/35 to-black/10"
          />

          <div className="absolute inset-x-0 bottom-0 p-4 flex flex-col gap-2">
            <div>
              <h3 className="text-lg font-extrabold text-[#F6F1E7] leading-snug line-clamp-1">
                {dish.name}
              </h3>
              <p className="text-xs text-[#B5ACA0] line-clamp-1 mt-0.5">
                {dish.description}
              </p>
            </div>

            <div className="flex items-center justify-between pt-1">
              <span className="text-base font-extrabold text-[#d9a441] tabular-nums">
                {formatIQD(dish.basePrice)}
              </span>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onQuickAdd(dish);
                }}
                className="min-h-[40px] px-4 py-2 rounded-xl bg-[#d9a441] hover:bg-[#e5b454] active:scale-[0.97] text-[#0e0e0e] text-xs font-extrabold inline-flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap shrink-0 shadow-md shadow-black/40"
                aria-label={`أضف ${dish.name}`}
              >
                <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>أضف</span>
              </button>
            </div>
          </div>
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.4,
        delay: Math.min(index * 0.04, 0.2),
        ease: [0.16, 1, 0.3, 1],
      }}
      onClick={() => onOpenSheet(dish)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpenSheet(dish);
        }
      }}
      className="group rounded-3xl bg-[#161513] border border-white/[0.08] overflow-hidden shadow-lg shadow-black/30 hover:border-[#d9a441]/35 transition-all duration-300 cursor-pointer flex flex-col focus-visible:outline-2 focus-visible:outline-[#d9a441]"
    >
      <div className="relative h-48 sm:h-52 w-full overflow-hidden">
        <DishPhoto
          src={dish.imageUrl}
          alt={dish.name}
          fallbackGradient={dish.fallbackGradient}
          className="w-full h-full"
          imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
          overlayClassName="bg-gradient-to-t from-[#161513] via-[#0e0e0e]/20 to-transparent"
        />
      </div>

      <div className="p-4 pt-2 flex-1 flex flex-col justify-between gap-3">
        <div>
          <h3 className="text-base font-extrabold text-[#F6F1E7] leading-snug line-clamp-1">
            {dish.name}
          </h3>
          <p className="text-xs text-[#B5ACA0] line-clamp-2 mt-1.5 leading-relaxed">
            {dish.description}
          </p>
        </div>

        <div className="flex items-center justify-between gap-3 pt-3 border-t border-white/[0.06]">
          <div className="flex flex-col">
            <span className="text-base font-extrabold text-[#d9a441] tabular-nums">
              {formatIQD(dish.basePrice)}
            </span>
            <span className="text-[11px] text-[#7F776B] tabular-nums">
              تحضير {dish.prepMinutes} دقيقة
            </span>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onQuickAdd(dish);
            }}
            className="min-h-[42px] px-4 py-2 rounded-xl bg-[#d9a441] hover:bg-[#e5b454] active:scale-[0.97] text-[#0e0e0e] text-xs font-extrabold inline-flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap shrink-0"
            aria-label={`أضف ${dish.name}`}
          >
            <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>أضف</span>
          </button>
        </div>
      </div>
    </motion.article>
  );
}
