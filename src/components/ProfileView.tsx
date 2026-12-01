import React, { useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Globe,
  MessageCircle,
  Package,
  User,
} from 'lucide-react';
import { Language, Order, StoreSettings, UserProfile } from '../types/store';
import {
  IRAQI_GOVERNORATES,
  ORDER_STATUS_LABELS,
  UI_TEXT,
} from '../data/translations';
import { buildWhatsappOrderUrl, formatIqd } from '../utils/storage';

interface ProfileViewProps {
  lang: Language;
  profile: UserProfile;
  orders: Order[];
  settings: StoreSettings;
  onSaveProfile: (profile: UserProfile) => void;
  onToggleLanguage: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  lang,
  profile,
  orders,
  settings,
  onSaveProfile,
  onToggleLanguage,
}) => {
  const t = UI_TEXT[lang];
  const [form, setForm] = useState<UserProfile>(profile);
  const [savedNotice, setSavedNotice] = useState(false);
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(
    orders[0]?.id || null
  );

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile(form);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 lg:px-8 pt-6 pb-28 lg:pb-16 space-y-8">
      {/* Header Card */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-[#111111] text-[#C6A152] flex items-center justify-center shrink-0">
            <User className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-[#111111]">
              {profile.name ? profile.name : t.myProfile}
            </h1>
            <p className="text-xs text-[#6B675E]">{t.tagline}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={onToggleLanguage}
          className="h-10 px-4 rounded-xl border border-[#E6E2DA] bg-white hover:border-[#111111] text-xs font-bold text-[#111111] flex items-center gap-2 cursor-pointer"
        >
          <Globe className="w-4 h-4 text-[#8E6D28]" />
          <span>{lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}</span>
        </button>
      </div>

      {/* Saved Delivery Profile */}
      <section className="bg-[#FAF8F3] border border-[#EAE5DA] rounded-3xl p-5 sm:p-6">
        <h2 className="text-base font-extrabold text-[#111111] mb-4">
          {t.savedDetails}
        </h2>
        <form onSubmit={handleSave} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-[#5A5853] mb-1">
              {t.fullName}
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder={t.fullNamePlaceholder}
              className="w-full h-11 px-3.5 rounded-xl border border-[#E6E2DA] bg-white text-sm outline-none focus:border-[#C6A152]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#5A5853] mb-1">
              {t.phone}
            </label>
            <input
              type="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder={t.phonePlaceholder}
              dir="ltr"
              className="w-full h-11 px-3.5 rounded-xl border border-[#E6E2DA] bg-white text-sm text-start outline-none focus:border-[#C6A152] tabular-nums"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#5A5853] mb-1">
              {t.governorate}
            </label>
            <select
              value={form.governorateId}
              onChange={(e) => setForm({ ...form, governorateId: e.target.value })}
              className="w-full h-11 px-3.5 rounded-xl border border-[#E6E2DA] bg-white text-sm outline-none focus:border-[#C6A152]"
            >
              {IRAQI_GOVERNORATES.map((g) => (
                <option key={g.id} value={g.id}>
                  {lang === 'ar' ? g.nameAr : g.nameEn}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#5A5853] mb-1">
              {t.address}
            </label>
            <input
              type="text"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              placeholder={t.addressPlaceholder}
              className="w-full h-11 px-3.5 rounded-xl border border-[#E6E2DA] bg-white text-sm outline-none focus:border-[#C6A152]"
            />
          </div>

          <div className="sm:col-span-2 flex items-center gap-3 pt-1">
            <button
              type="submit"
              className="h-11 px-6 rounded-xl bg-[#111111] hover:bg-[#242424] text-white text-xs font-bold transition-colors cursor-pointer"
            >
              {t.saveProfile}
            </button>
            {savedNotice && (
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#8E6D28]">
                <Check className="w-4 h-4" />
                {t.profileSaved}
              </span>
            )}
          </div>
        </form>
      </section>

      {/* Order History */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-extrabold text-[#111111]">{t.orderHistory}</h2>
          <span className="text-xs font-semibold text-[#78746D] tabular-nums">
            {orders.length}
          </span>
        </div>

        {orders.length === 0 ? (
          <div className="p-8 rounded-3xl border border-[#EFECE4] bg-white text-center">
            <Package className="w-7 h-7 text-[#8E6D28] mx-auto mb-2 opacity-75" />
            <p className="text-sm font-medium text-[#6B675E]">{t.noOrdersYet}</p>
          </div>
        ) : (
          <div className="space-y-3">
            {orders.map((order) => {
              const isOpen = expandedOrderId === order.id;
              const gov = IRAQI_GOVERNORATES.find(
                (g) => g.id === order.governorateId
              );
              const statusLabel = ORDER_STATUS_LABELS[order.status][lang];
              const dateStr = new Date(order.createdAt).toLocaleDateString(
                lang === 'ar' ? 'ar-IQ' : 'en-US',
                { year: 'numeric', month: 'short', day: 'numeric' }
              );
              const waUrl = buildWhatsappOrderUrl(
                order,
                settings.whatsappNumber,
                lang
              );

              return (
                <div
                  key={order.id}
                  className="rounded-2xl border border-[#E6E2DA] bg-white overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedOrderId(isOpen ? null : order.id)
                    }
                    className="w-full p-4 flex items-center justify-between gap-3 text-start hover:bg-[#FAF9F6] transition-colors cursor-pointer"
                  >
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[#6B675E]">
                        <span className="font-extrabold text-[#111111] tabular-nums">
                          {order.orderNumber}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{dateStr}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-bold text-[#8E6D28]">{statusLabel}</span>
                      </div>
                      <p className="text-sm font-bold text-[#111111] mt-1 tabular-nums">
                        {formatIqd(order.totalIqd, lang)}
                      </p>
                    </div>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-[#5A5853]" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-[#5A5853]" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-4 pt-2 border-t border-[#EFECE4] space-y-3 bg-[#FAF9F6]">
                      <div className="text-xs text-[#5A5853] space-y-1">
                        <p>
                          <strong className="text-[#111111]">{order.customerName}</strong>{' '}
                          ·{' '}
                          <span dir="ltr" className="tabular-nums">
                            {order.phone}
                          </span>
                        </p>
                        <p>
                          {gov ? (lang === 'ar' ? gov.nameAr : gov.nameEn) : ''} —{' '}
                          {order.address}
                        </p>
                      </div>

                      <div className="space-y-2">
                        {order.items.map((it, idx) => (
                          <div
                            key={idx}
                            className="flex items-center justify-between gap-2 text-xs bg-white p-2.5 rounded-xl border border-[#EFECE4]"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              {it.image && (
                                <img
                                  src={it.image}
                                  alt=""
                                  referrerPolicy="no-referrer"
                                  className="w-10 h-12 rounded-lg object-cover bg-[#F6F4EF] shrink-0"
                                />
                              )}
                              <div className="min-w-0">
                                <p className="font-bold text-[#111111] truncate">
                                  {lang === 'ar' ? it.nameAr : it.nameEn}
                                </p>
                                <p className="text-[#6B675E]">
                                  {it.size} ·{' '}
                                  {lang === 'ar' ? it.colorNameAr : it.colorNameEn} ×{' '}
                                  {it.quantity}
                                </p>
                              </div>
                            </div>
                            <span className="font-bold text-[#111111] tabular-nums shrink-0">
                              {formatIqd(it.priceIqd * it.quantity, lang)}
                            </span>
                          </div>
                        ))}
                      </div>

                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 h-10 px-4 rounded-xl bg-[#111111] text-[#C6A152] text-xs font-bold"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>{t.sendViaWhatsapp}</span>
                      </a>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
