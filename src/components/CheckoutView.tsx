import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Banknote,
  CheckCircle2,
  MessageCircle,
} from 'lucide-react';
import {
  CartItem,
  Language,
  Order,
  OrderItemSnapshot,
  Product,
  StoreSettings,
  UserProfile,
} from '../types/store';
import { IRAQI_GOVERNORATES, UI_TEXT } from '../data/translations';
import { buildWhatsappOrderUrl, formatIqd } from '../utils/storage';

interface CheckoutViewProps {
  lang: Language;
  cart: CartItem[];
  products: Product[];
  profile: UserProfile;
  settings: StoreSettings;
  onBackToCart: () => void;
  onPlaceOrder: (order: Order, updatedProfile: UserProfile) => void;
  onBackToHome: () => void;
  onGoToOrders: () => void;
}

export const CheckoutView: React.FC<CheckoutViewProps> = ({
  lang,
  cart,
  products,
  profile,
  settings,
  onBackToCart,
  onPlaceOrder,
  onBackToHome,
  onGoToOrders,
}) => {
  const t = UI_TEXT[lang];
  const [name, setName] = useState(profile.name);
  const [phone, setPhone] = useState(profile.phone);
  const [governorateId, setGovernorateId] = useState(
    profile.governorateId || 'baghdad'
  );
  const [address, setAddress] = useState(profile.address);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  const resolvedItems: OrderItemSnapshot[] = cart
    .map((c) => {
      const p = products.find((prod) => prod.id === c.productId);
      if (!p) return null;
      const col = p.colors.find((x) => x.id === c.colorId) || p.colors[0];
      return {
        productId: p.id,
        nameAr: p.nameAr,
        nameEn: p.nameEn,
        priceIqd: p.priceIqd,
        size: c.size,
        colorNameAr: col ? col.nameAr : '',
        colorNameEn: col ? col.nameEn : '',
        colorHex: col ? col.hex : '#111111',
        quantity: c.quantity,
        image: p.images[0] || '',
      };
    })
    .filter((x): x is OrderItemSnapshot => x !== null);

  const subtotalIqd = resolvedItems.reduce(
    (sum, item) => sum + item.priceIqd * item.quantity,
    0
  );

  const gov =
    IRAQI_GOVERNORATES.find((g) => g.id === governorateId) ||
    IRAQI_GOVERNORATES[0];

  const deliveryFeeIqd =
    subtotalIqd >= settings.freeDeliveryThresholdIqd ? 0 : gov.deliveryFeeIqd;
  const totalIqd = subtotalIqd + deliveryFeeIqd;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || phone.trim().length < 7 || !address.trim()) {
      setError(t.formErrorRequired);
      return;
    }
    setError('');

    const orderNum = `#ATH-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      orderNumber: orderNum,
      customerName: name.trim(),
      phone: phone.trim(),
      governorateId,
      address: address.trim(),
      notes: notes.trim(),
      paymentMethod: 'cod',
      items: resolvedItems,
      subtotalIqd,
      deliveryFeeIqd,
      totalIqd,
      status: 'new',
      createdAt: Date.now(),
    };

    const nextProfile: UserProfile = {
      name: name.trim(),
      phone: phone.trim(),
      governorateId,
      address: address.trim(),
    };

    onPlaceOrder(newOrder, nextProfile);
    setConfirmedOrder(newOrder);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (confirmedOrder) {
    const waUrl = buildWhatsappOrderUrl(
      confirmedOrder,
      settings.whatsappNumber,
      lang
    );
    const govObj = IRAQI_GOVERNORATES.find(
      (g) => g.id === confirmedOrder.governorateId
    );

    return (
      <div className="max-w-xl mx-auto px-4 pt-8 pb-28">
        <div className="bg-[#FAF8F3] border border-[#E6DFD0] rounded-3xl p-6 sm:p-8 text-center">
          <div className="w-16 h-16 rounded-full bg-[#111111] text-[#C6A152] flex items-center justify-center mx-auto mb-5">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-extrabold text-[#111111]">
            {t.orderConfirmedTitle}
          </h1>
          <p className="text-sm text-[#5A5853] mt-2">{t.orderConfirmedSub}</p>
          <p className="mt-2 text-2xl font-extrabold text-[#8E6D28] tabular-nums">
            {confirmedOrder.orderNumber}
          </p>

          <div className="mt-6 bg-white rounded-2xl border border-[#EAE5DA] p-4 text-start space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-[#6B675E]">{t.fullName}</span>
              <span className="font-bold text-[#111111]">
                {confirmedOrder.customerName}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6B675E]">{t.phone}</span>
              <span className="font-bold text-[#111111] tabular-nums" dir="ltr">
                {confirmedOrder.phone}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6B675E]">{t.governorate}</span>
              <span className="font-bold text-[#111111]">
                {govObj ? (lang === 'ar' ? govObj.nameAr : govObj.nameEn) : ''}
              </span>
            </div>
            <div className="flex justify-between pt-2 border-t border-[#EFECE4]">
              <span className="font-bold text-[#111111]">{t.total}</span>
              <span className="font-extrabold text-[#111111] tabular-nums">
                {formatIqd(confirmedOrder.totalIqd, lang)}
              </span>
            </div>
          </div>

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 w-full h-13 rounded-2xl bg-[#111111] hover:bg-[#222222] text-[#C6A152] text-sm font-bold flex items-center justify-center gap-2 transition-colors"
          >
            <MessageCircle className="w-5 h-5" />
            <span>{t.sendViaWhatsapp}</span>
          </a>
          <p className="mt-2 text-xs text-[#6B675E] leading-relaxed">
            {t.whatsappHint}
          </p>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={onGoToOrders}
              className="h-11 rounded-xl border border-[#E6E2DA] bg-white text-xs font-bold text-[#111111] cursor-pointer"
            >
              {t.viewOrderHistory}
            </button>
            <button
              type="button"
              onClick={onBackToHome}
              className="h-11 rounded-xl bg-[#EFECE4] text-xs font-bold text-[#111111] cursor-pointer"
            >
              {t.backToHome}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 lg:px-8 pt-5 pb-28 lg:pb-16">
      <button
        type="button"
        onClick={onBackToCart}
        className="inline-flex items-center gap-2 h-10 px-3 rounded-xl bg-[#F6F4EF] text-xs font-bold text-[#111111] mb-4 cursor-pointer"
      >
        {lang === 'ar' ? (
          <ArrowRight className="w-4 h-4" />
        ) : (
          <ArrowLeft className="w-4 h-4" />
        )}
        <span>{t.yourCart}</span>
      </button>

      <h1 className="text-2xl font-extrabold text-[#111111] mb-6">
        {t.checkoutTitle}
      </h1>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
      >
        {/* Customer Details */}
        <div className="lg:col-span-7 space-y-4">
          {error && (
            <div className="p-3.5 rounded-2xl bg-red-50 border border-red-200 text-xs font-bold text-red-700">
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-[#111111] mb-1.5">
              {t.fullName} *
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t.fullNamePlaceholder}
              required
              className="w-full h-12 px-4 rounded-xl border border-[#E6E2DA] bg-white text-sm text-[#111111] outline-none focus:border-[#C6A152]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#111111] mb-1.5">
              {t.phone} *
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder={t.phonePlaceholder}
              required
              dir="ltr"
              className="w-full h-12 px-4 rounded-xl border border-[#E6E2DA] bg-white text-sm text-[#111111] text-start outline-none focus:border-[#C6A152] tabular-nums"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#111111] mb-1.5">
              {t.governorate} *
            </label>
            <select
              value={governorateId}
              onChange={(e) => setGovernorateId(e.target.value)}
              className="w-full h-12 px-4 rounded-xl border border-[#E6E2DA] bg-white text-sm font-semibold text-[#111111] outline-none focus:border-[#C6A152]"
            >
              {IRAQI_GOVERNORATES.map((g) => (
                <option key={g.id} value={g.id}>
                  {lang === 'ar' ? g.nameAr : g.nameEn} (
                  {formatIqd(g.deliveryFeeIqd, lang)})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#111111] mb-1.5">
              {t.address} *
            </label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder={t.addressPlaceholder}
              required
              className="w-full h-12 px-4 rounded-xl border border-[#E6E2DA] bg-white text-sm text-[#111111] outline-none focus:border-[#C6A152]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#111111] mb-1.5">
              {t.notes}
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={t.notesPlaceholder}
              rows={3}
              className="w-full p-4 rounded-xl border border-[#E6E2DA] bg-white text-sm text-[#111111] outline-none focus:border-[#C6A152]"
            />
          </div>

          {/* Payment Method: Cash on Delivery */}
          <div className="pt-2">
            <span className="block text-xs font-bold text-[#111111] mb-2">
              {t.paymentMethod}
            </span>
            <div className="p-4 rounded-2xl border-2 border-[#111111] bg-[#FAF8F3] flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#111111] text-[#C6A152] flex items-center justify-center shrink-0">
                <Banknote className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-extrabold text-[#111111]">
                  {t.cashOnDelivery}
                </p>
                <p className="text-xs text-[#5A5853] mt-0.5">{t.codSub}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-5 bg-[#FAF8F3] border border-[#EAE5DA] rounded-3xl p-6 space-y-4">
          <h2 className="text-base font-extrabold text-[#111111]">
            {t.yourCart} ({resolvedItems.length})
          </h2>

          <div className="space-y-3 max-h-60 overflow-y-auto pe-1">
            {resolvedItems.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between gap-3 text-xs">
                <div className="min-w-0">
                  <p className="font-bold text-[#111111] truncate">
                    {lang === 'ar' ? item.nameAr : item.nameEn}
                  </p>
                  <p className="text-[#6B675E]">
                    {item.size} · {lang === 'ar' ? item.colorNameAr : item.colorNameEn} ×{' '}
                    {item.quantity}
                  </p>
                </div>
                <span className="font-bold text-[#111111] tabular-nums shrink-0">
                  {formatIqd(item.priceIqd * item.quantity, lang)}
                </span>
              </div>
            ))}
          </div>

          <div className="h-[1px] bg-[#E6E2DA]" />

          <div className="flex justify-between text-sm">
            <span className="text-[#5A5853]">{t.subtotal}</span>
            <span className="font-bold tabular-nums">
              {formatIqd(subtotalIqd, lang)}
            </span>
          </div>

          <div className="flex justify-between text-sm">
            <span className="text-[#5A5853]">{t.deliveryFee}</span>
            <span className="font-bold tabular-nums">
              {deliveryFeeIqd === 0 ? (
                <span className="text-[#8E6D28]">{t.freeDelivery}</span>
              ) : (
                formatIqd(deliveryFeeIqd, lang)
              )}
            </span>
          </div>

          <div className="h-[1px] bg-[#E6E2DA]" />

          <div className="flex justify-between items-baseline">
            <span className="text-base font-extrabold text-[#111111]">{t.total}</span>
            <span className="text-xl font-extrabold text-[#111111] tabular-nums">
              {formatIqd(totalIqd, lang)}
            </span>
          </div>

          <button
            type="submit"
            className="w-full h-13 rounded-2xl bg-[#111111] hover:bg-[#242424] text-white text-sm font-bold transition-colors cursor-pointer"
          >
            {t.confirmOrder}
          </button>
        </div>
      </form>
    </div>
  );
};
