import { useState } from 'react';
import {
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  ArrowRight,
  X,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  COUPON_CODE,
  COUPON_RATE,
  DELIVERY_FEE,
  DISHES,
} from '../data/menuData';
import { CartItem, OrderRecord, UserProfile } from '../types/restaurant';
import { formatIQD } from '../utils/restaurantStorage';
import { DishPhoto } from './DishPhoto';

interface CartViewProps {
  cart: CartItem[];
  appliedCoupon: string;
  profile: UserProfile;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onApplyCoupon: (code: string) => void;
  onPlaceOrder: (order: OrderRecord, updatedProfile: UserProfile) => void;
  onGoToMenu: () => void;
  onGoToHome: () => void;
  onGoToAccount: () => void;
}

type CartStage = 'cart' | 'form' | 'success';

export function CartView({
  cart,
  appliedCoupon,
  profile,
  onUpdateQty,
  onRemoveItem,
  onApplyCoupon,
  onPlaceOrder,
  onGoToMenu,
  onGoToHome,
  onGoToAccount,
}: CartViewProps) {
  const [stage, setStage] = useState<CartStage>('cart');
  const [couponInput, setCouponInput] = useState(appliedCoupon);
  const [couponError, setCouponError] = useState('');

  const [name, setName] = useState(profile.name);
  const [phone, setPhone] = useState(profile.phone);
  const [address, setAddress] = useState(profile.address);
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [lastOrder, setLastOrder] = useState<OrderRecord | null>(null);

  const subtotal = cart.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );
  const hasDiscount = appliedCoupon === COUPON_CODE;
  const discount = hasDiscount ? Math.round(subtotal * COUPON_RATE) : 0;
  const deliveryFee = cart.length > 0 ? DELIVERY_FEE : 0;
  const total = Math.max(0, subtotal - discount + deliveryFee);

  const handleCouponSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = couponInput.trim();
    if (!cleaned) {
      setCouponError('يرجى إدخال رمز الخصم أولاً');
      return;
    }
    if (cleaned === COUPON_CODE) {
      setCouponError('');
      onApplyCoupon(COUPON_CODE);
    } else {
      setCouponError(`الكود غير صالح، جرّب الكود "${COUPON_CODE}" لخصم 10%`);
      onApplyCoupon('');
    }
  };

  const handleOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !address.trim()) {
      setFormError('يرجى ملء الاسم ورقم الهاتف والعنوان لإتمام النموذج التجريبي.');
      return;
    }

    const orderItems = cart.map((item) => {
      const dish = DISHES.find((d) => d.id === item.dishId);
      return {
        dishId: item.dishId,
        name: dish?.name || 'طبق من ذوق',
        sizeLabel: item.sizeLabel,
        qty: item.quantity,
        lineTotal: item.unitPrice * item.quantity,
      };
    });

    const summary = orderItems
      .map((item) => `${item.name} × ${item.qty}`)
      .join('، ');

    const newOrder: OrderRecord = {
      id: `THQ-${Math.floor(1000 + Math.random() * 9000)}`,
      dateLabel: 'الآن · طلب تجريبي',
      itemsSummary: summary,
      itemCount: cart.reduce((s, i) => s + i.quantity, 0),
      subtotal,
      discount,
      deliveryFee,
      total,
      status: 'طلب تجريبي محلي',
      customerName: name.trim(),
      phone: phone.trim(),
      address: address.trim(),
      notes: notes.trim() || undefined,
      items: orderItems,
    };

    onPlaceOrder(newOrder, {
      name: name.trim(),
      phone: phone.trim(),
      address: address.trim(),
    });
    setLastOrder(newOrder);
    setFormError('');
    setStage('success');
  };

  if (stage === 'success' && lastOrder) {
    return (
      <div className="max-w-lg mx-auto px-4 sm:px-6 pt-8 pb-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl bg-[#161513] border border-[#d9a441]/30 p-6 sm:p-8 text-center space-y-5 shadow-2xl shadow-black/50"
        >
          <div className="w-16 h-16 mx-auto rounded-2xl bg-[#d9a441]/15 border border-[#d9a441]/30 flex items-center justify-center text-[#d9a441]">
            <CheckCircle2 className="w-9 h-9" />
          </div>

          <div className="space-y-1.5">
            <h1 className="text-xl font-extrabold text-[#F6F1E7]">
              تم استلام طلبك (نموذج تجريبي)
            </h1>
            <p className="text-xs text-[#B5ACA0] leading-relaxed">
              هذا عرض تفاعلي يعمل محلياً في المتصفح فقط — لم يتم إرسال هذا
              الطلب إلى أي مطعم أو خادم خارجي.
            </p>
          </div>

          <div className="rounded-2xl bg-[#0e0e0e] border border-white/[0.07] p-4 text-right space-y-2.5 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-[#7F776B]">رقم الطلب</span>
              <span className="font-bold text-[#d9a441] tabular-nums">
                {lastOrder.id}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#7F776B]">الاسم</span>
              <span className="font-semibold text-[#F6F1E7]">
                {lastOrder.customerName}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#7F776B]">العنوان</span>
              <span className="font-semibold text-[#F6F1E7] truncate max-w-[60%]">
                {lastOrder.address}
              </span>
            </div>
            <div className="pt-2.5 border-t border-white/[0.06] flex items-center justify-between text-sm">
              <span className="font-bold text-[#F6F1E7]">الإجمالي</span>
              <span className="font-extrabold text-[#d9a441] tabular-nums">
                {formatIQD(lastOrder.total)}
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => {
                setStage('cart');
                onGoToAccount();
              }}
              className="flex-1 min-h-[46px] px-4 py-2.5 rounded-xl bg-[#d9a441] hover:bg-[#e5b454] text-[#0e0e0e] text-sm font-extrabold transition-colors cursor-pointer"
            >
              طلباتي السابقة
            </button>
            <button
              type="button"
              onClick={() => {
                setStage('cart');
                onGoToHome();
              }}
              className="flex-1 min-h-[46px] px-4 py-2.5 rounded-xl bg-[#22201C] hover:bg-[#2B2823] text-[#F6F1E7] text-sm font-bold border border-white/[0.08] transition-colors cursor-pointer"
            >
              العودة للرئيسية
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-lg mx-auto px-4 sm:px-6 pt-10 pb-8">
        <div className="rounded-3xl bg-[#161513] border border-white/[0.08] p-8 text-center space-y-4">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-[#22201C] border border-white/[0.07] flex items-center justify-center text-[#d9a441]">
            <ShoppingBag className="w-7 h-7" />
          </div>
          <div className="space-y-1.5">
            <h1 className="text-lg font-extrabold text-[#F6F1E7]">
              سلة الطلبات فارغة
            </h1>
            <p className="text-xs text-[#B5ACA0] leading-relaxed">
              تصفح قائمة ذوق واختر أطباقك المفضلة — استخدم كود{' '}
              <span className="text-[#d9a441] font-bold">{COUPON_CODE}</span>{' '}
              لخصم 10%.
            </p>
          </div>
          <button
            type="button"
            onClick={onGoToMenu}
            className="min-h-[46px] px-6 py-2.5 rounded-xl bg-[#d9a441] hover:bg-[#e5b454] text-[#0e0e0e] text-sm font-extrabold transition-colors cursor-pointer"
          >
            تصفح القائمة
          </button>
        </div>
      </div>
    );
  }

  if (stage === 'form') {
    return (
      <div className="max-w-lg mx-auto px-4 sm:px-6 pt-6 pb-8 space-y-5">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setStage('cart')}
            aria-label="العودة للسلة"
            className="w-10 h-10 rounded-xl bg-[#161513] border border-white/[0.08] flex items-center justify-center text-[#F6F1E7] hover:border-[#d9a441]/50 cursor-pointer"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-extrabold text-[#F6F1E7]">
              تفاصيل التوصيل
            </h1>
            <p className="text-xs text-[#7F776B]">
              أدخل بياناتك لإكمال النموذج التجريبي
            </p>
          </div>
        </div>

        <form
          onSubmit={handleOrderSubmit}
          className="rounded-3xl bg-[#161513] border border-white/[0.08] p-5 space-y-4"
        >
          <div className="space-y-1.5">
            <label
              htmlFor="order-name"
              className="block text-xs font-bold text-[#F6F1E7]"
            >
              الاسم *
            </label>
            <input
              id="order-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="مثال: علي الحسيني"
              className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-[#0e0e0e] border border-white/[0.09] text-sm text-[#F6F1E7] placeholder:text-[#7F776B] focus:outline-none focus:border-[#d9a441]"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="order-phone"
              className="block text-xs font-bold text-[#F6F1E7]"
            >
              الهاتف *
            </label>
            <input
              id="order-phone"
              type="tel"
              dir="ltr"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="0770 000 0000"
              className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-[#0e0e0e] border border-white/[0.09] text-sm text-[#F6F1E7] text-right placeholder:text-[#7F776B] focus:outline-none focus:border-[#d9a441]"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="order-address"
              className="block text-xs font-bold text-[#F6F1E7]"
            >
              العنوان *
            </label>
            <input
              id="order-address"
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="بغداد، المنصور، أقرب نقطة دالة..."
              className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-[#0e0e0e] border border-white/[0.09] text-sm text-[#F6F1E7] placeholder:text-[#7F776B] focus:outline-none focus:border-[#d9a441]"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="order-notes"
              className="block text-xs font-bold text-[#F6F1E7]"
            >
              ملاحظات (اختياري)
            </label>
            <textarea
              id="order-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="مثال: بدون بصل، الاتصال عند الوصول..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#0e0e0e] border border-white/[0.09] text-sm text-[#F6F1E7] placeholder:text-[#7F776B] focus:outline-none focus:border-[#d9a441] resize-none"
            />
          </div>

          {formError && (
            <p className="text-xs font-semibold text-rose-400" role="alert">
              {formError}
            </p>
          )}

          <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-sm">
            <span className="text-[#B5ACA0]">الإجمالي</span>
            <span className="font-extrabold text-[#d9a441] tabular-nums">
              {formatIQD(total)}
            </span>
          </div>

          <button
            type="submit"
            className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-[#d9a441] hover:bg-[#e5b454] active:scale-[0.98] text-[#0e0e0e] text-sm font-extrabold transition-all shadow-lg shadow-[#d9a441]/15 cursor-pointer"
          >
            تأكيد الطلب
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-6 pb-8 space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-black text-[#F6F1E7]">السلة</h1>
        <span className="text-xs text-[#7F776B] tabular-nums">
          {cart.reduce((s, i) => s + i.quantity, 0)} عناصر
        </span>
      </div>

      {/* Cart Items */}
      <div className="space-y-3">
        {cart.map((item) => {
          const dish = DISHES.find((d) => d.id === item.dishId);
          if (!dish) return null;
          const lineTotal = item.unitPrice * item.quantity;
          return (
            <div
              key={item.key}
              className="rounded-2xl bg-[#161513] border border-white/[0.08] p-3.5 flex gap-3.5 items-start"
            >
              <DishPhoto
                src={dish.imageUrl}
                alt={dish.name}
                fallbackGradient={dish.fallbackGradient}
                className="w-20 h-20 rounded-xl shrink-0 border border-white/[0.07]"
                overlayClassName="bg-gradient-to-t from-[#0e0e0e]/50 to-transparent"
              />

              <div className="flex-1 min-w-0 space-y-1.5">
                <div className="flex items-start justify-between gap-2">
                  <h2 className="text-sm font-bold text-[#F6F1E7] leading-snug">
                    {dish.name}
                  </h2>
                  <button
                    type="button"
                    onClick={() => onRemoveItem(item.key)}
                    aria-label={`حذف ${dish.name}`}
                    className="w-8 h-8 -mt-1 -ml-1 rounded-lg flex items-center justify-center text-[#7F776B] hover:text-rose-400 hover:bg-white/[0.05] transition-colors cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-xs text-[#7F776B] leading-relaxed">
                  {item.sizeLabel}
                  {item.extraLabels.length > 0 &&
                    ` · ${item.extraLabels.join('، ')}`}
                </p>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-sm font-extrabold text-[#d9a441] tabular-nums">
                    {formatIQD(lineTotal)}
                  </span>

                  <div className="flex items-center bg-[#0e0e0e] border border-white/[0.08] rounded-xl p-0.5">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.key, -1)}
                      aria-label="تقليل الكمية"
                      className="w-9 h-9 rounded-lg flex items-center justify-center text-[#F6F1E7] hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-7 text-center text-xs font-extrabold text-[#F6F1E7] tabular-nums">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.key, 1)}
                      aria-label="زيادة الكمية"
                      className="w-9 h-9 rounded-lg flex items-center justify-center text-[#F6F1E7] hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Coupon Code */}
      <div className="rounded-2xl bg-[#161513] border border-white/[0.08] p-4 space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-[#F6F1E7] flex items-center gap-1.5">
            <Tag className="w-3.5 h-3.5 text-[#d9a441]" />
            <span>كود الخصم</span>
          </span>
          {!hasDiscount && (
            <button
              type="button"
              onClick={() => {
                setCouponInput(COUPON_CODE);
                setCouponError('');
                onApplyCoupon(COUPON_CODE);
              }}
              className="text-[11px] font-semibold text-[#d9a441] hover:underline cursor-pointer"
            >
              تطبيق {COUPON_CODE} (خصم 10%)
            </button>
          )}
        </div>

        <form onSubmit={handleCouponSubmit} className="flex gap-2">
          <input
            type="text"
            value={couponInput}
            onChange={(e) => {
              setCouponInput(e.target.value);
              if (couponError) setCouponError('');
            }}
            placeholder={`أدخل كود الخصم (مثال: ${COUPON_CODE})`}
            aria-label="كود الخصم"
            className="flex-1 min-h-[44px] px-3.5 py-2 rounded-xl bg-[#0e0e0e] border border-white/[0.09] text-sm text-[#F6F1E7] placeholder:text-[#7F776B] focus:outline-none focus:border-[#d9a441]"
          />
          {hasDiscount ? (
            <button
              type="button"
              onClick={() => {
                setCouponInput('');
                onApplyCoupon('');
              }}
              className="min-h-[44px] px-4 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-xs font-bold text-[#F6F1E7] flex items-center gap-1 cursor-pointer shrink-0"
            >
              <X className="w-3.5 h-3.5" />
              <span>إزالة</span>
            </button>
          ) : (
            <button
              type="submit"
              className="min-h-[44px] px-5 rounded-xl bg-[#22201C] hover:bg-[#2B2823] border border-[#d9a441]/30 text-xs font-bold text-[#d9a441] cursor-pointer shrink-0"
            >
              تطبيق
            </button>
          )}
        </form>

        {hasDiscount && (
          <p className="text-xs font-semibold text-emerald-400">
            تم تطبيق كود {COUPON_CODE} — خصم 10% على المجموع الفرعي
          </p>
        )}
        {couponError && (
          <p className="text-xs font-semibold text-rose-400" role="alert">
            {couponError}
          </p>
        )}
      </div>

      {/* Price Breakdown */}
      <div className="rounded-2xl bg-[#161513] border border-white/[0.08] p-4 space-y-2.5 text-sm">
        <div className="flex items-center justify-between text-[#B5ACA0]">
          <span>المجموع الفرعي</span>
          <span className="tabular-nums font-semibold">
            {formatIQD(subtotal)}
          </span>
        </div>

        {hasDiscount && (
          <div className="flex items-center justify-between text-emerald-400">
            <span>خصم ({COUPON_CODE} · 10%)</span>
            <span className="tabular-nums font-semibold">
              -{formatIQD(discount)}
            </span>
          </div>
        )}

        <div className="flex items-center justify-between text-[#B5ACA0]">
          <span>رسوم التوصيل</span>
          <span className="tabular-nums font-semibold">
            {formatIQD(deliveryFee)}
          </span>
        </div>

        <div className="pt-2.5 border-t border-white/[0.08] flex items-center justify-between text-base">
          <span className="font-extrabold text-[#F6F1E7]">الإجمالي</span>
          <span className="font-extrabold text-[#d9a441] tabular-nums">
            {formatIQD(total)}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setStage('form')}
          className="w-full mt-2 min-h-[48px] px-5 py-3 rounded-xl bg-[#d9a441] hover:bg-[#e5b454] active:scale-[0.98] text-[#0e0e0e] text-sm font-extrabold transition-all shadow-lg shadow-[#d9a441]/15 cursor-pointer"
        >
          اطلب الآن
        </button>
      </div>
    </div>
  );
}
