import { useRef } from 'react';
import { ArrowLeft } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import {
  CATEGORIES,
  DISHES,
  HERO_INTERIOR_PHOTO,
  OFFER_BANNER_PHOTO,
} from '../data/menuData';
import { CategoryId, Dish } from '../types/restaurant';
import { DishCard } from './DishCard';
import { DishPhoto } from './DishPhoto';

interface HomeViewProps {
  onOpenSheet: (dish: Dish) => void;
  onQuickAdd: (dish: Dish) => void;
  onGoToMenu: (category?: CategoryId) => void;
}

export function HomeView({
  onOpenSheet,
  onQuickAdd,
  onGoToMenu,
}: HomeViewProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);

  const popularDishes = DISHES.filter((d) => d.isPopular);

  return (
    <div className="space-y-12 pb-8">
      {/* Full-Screen Editorial Hero */}
      <section
        ref={heroRef}
        aria-label="الواجهة الرئيسية لمطعم ذوق"
        className="relative w-full min-h-[84vh] sm:min-h-[86vh] flex items-end overflow-hidden"
      >
        <motion.div
          style={{ y: heroParallaxY, scale: heroScale }}
          className="absolute inset-0 will-change-transform"
        >
          <DishPhoto
            src={HERO_INTERIOR_PHOTO}
            alt="الأجواء الداخلية الفاخرة لمطعم ذوق"
            fallbackGradient="linear-gradient(155deg, #2b1a10 0%, #16110d 55%, #0e0e0e 100%)"
            priority
            className="w-full h-full"
            overlayClassName="bg-gradient-to-t from-[#0e0e0e] via-[#0e0e0e]/45 to-[#0e0e0e]/45"
          />
        </motion.div>

        <div className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-8 pb-12 sm:pb-16 pt-28">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl space-y-4"
          >
            <p className="text-xs sm:text-sm font-semibold text-[#d9a441] tracking-wide">
              بغداد · المنصور · مطبخ ومشاوي فاخرة
            </p>

            <h1 className="text-6xl sm:text-8xl font-black text-[#F6F1E7] leading-[0.95] tracking-tight">
              ذوق
            </h1>

            <p className="text-xl sm:text-2xl font-bold text-[#F6F1E7]/95 leading-snug text-balance">
              طعم يستاهل ترجع له
            </p>

            <p className="text-sm text-[#B5ACA0] leading-relaxed max-w-md">
              نختار أجود اللحوم العراقية الطازجة ونحضرها على جمر الفحم بلمسة
              عصرية أصيلة.
            </p>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onGoToMenu('all')}
                className="min-h-[50px] px-7 py-3.5 rounded-2xl bg-[#d9a441] hover:bg-[#e5b454] active:scale-[0.98] text-[#0e0e0e] text-base font-extrabold inline-flex items-center gap-2.5 transition-all shadow-xl shadow-[#d9a441]/20 cursor-pointer whitespace-nowrap"
              >
                <span>اطلب الآن</span>
                <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Content Container */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        {/* Category Chips */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          aria-label="أقسام القائمة"
          className="space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-extrabold text-[#F6F1E7]">الأقسام</h2>
            <button
              type="button"
              onClick={() => onGoToMenu('all')}
              className="text-xs font-bold text-[#d9a441] hover:underline cursor-pointer min-h-[36px] flex items-center"
            >
              تصفح الكل
            </button>
          </div>

          <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 sm:mx-0 sm:px-0">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => onGoToMenu(cat.id)}
                className="min-h-[44px] px-5 py-2.5 rounded-2xl bg-[#161513] hover:bg-[#d9a441] text-[#F6F1E7] hover:text-[#0e0e0e] border border-white/[0.08] hover:border-[#d9a441] text-sm font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                {cat.label}
              </button>
            ))}
          </div>
        </motion.section>

        {/* Horizontal "الأكثر طلباً" Carousel with Big Photo Cards */}
        <section aria-label="الأكثر طلباً" className="space-y-4">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-extrabold text-[#F6F1E7]">
                الأكثر طلباً
              </h2>
              <p className="text-xs text-[#B5ACA0] mt-1">
                الأطباق التي يختارها ضيوفنا في كل زيارة
              </p>
            </div>
            <button
              type="button"
              onClick={() => onGoToMenu('all')}
              className="text-xs font-bold text-[#d9a441] hover:underline cursor-pointer whitespace-nowrap shrink-0 min-h-[36px] flex items-center"
            >
              القائمة الكاملة
            </button>
          </div>

          <div className="flex gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory -mx-4 px-4 sm:mx-0 sm:px-0 pb-2">
            {popularDishes.map((dish, idx) => (
              <DishCard
                key={dish.id}
                dish={dish}
                variant="carousel"
                index={idx}
                onOpenSheet={onOpenSheet}
                onQuickAdd={onQuickAdd}
              />
            ))}
          </div>
        </section>

        {/* Wide Editorial Offer Banner */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          aria-label="عرض الغداء"
        >
          <div className="relative overflow-hidden rounded-3xl border border-[#d9a441]/25 min-h-[260px] sm:min-h-[300px] flex items-end shadow-2xl shadow-black/50">
            <DishPhoto
              src={OFFER_BANNER_PHOTO}
              alt="مشويات ذوق على الفحم"
              fallbackGradient="linear-gradient(135deg, #321b11 0%, #18120e 65%, #0e0e0e 100%)"
              className="absolute inset-0 w-full h-full"
              overlayClassName="bg-gradient-to-t from-[#0e0e0e] via-[#0e0e0e]/65 to-[#0e0e0e]/25"
            />

            <div className="relative z-10 w-full p-6 sm:p-10 flex flex-col sm:flex-row sm:items-end justify-between gap-5">
              <div className="space-y-2 max-w-lg">
                <p className="text-xs font-bold text-[#d9a441]">
                  عرض الظهيرة الحصري · ١٢:٠٠ — ٤:٠٠ عصراً
                </p>
                <h2 className="text-3xl sm:text-4xl font-black text-[#F6F1E7] leading-tight text-balance">
                  خصم 20% على الغداء
                </h2>
                <p className="text-sm text-[#B5ACA0] leading-relaxed">
                  استمتع بخصم فوري على وجبات المشاوي والبرغر المختارة طوال أيام
                  الأسبوع.
                </p>
              </div>

              <button
                type="button"
                onClick={() => onGoToMenu('grills')}
                className="min-h-[48px] px-6 py-3 rounded-2xl bg-[#d9a441] hover:bg-[#e5b454] active:scale-[0.98] text-[#0e0e0e] text-sm font-extrabold inline-flex items-center justify-center gap-2 transition-all cursor-pointer whitespace-nowrap shrink-0 shadow-lg shadow-black/40"
              >
                <span>اطلب وجبة الغداء</span>
                <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
