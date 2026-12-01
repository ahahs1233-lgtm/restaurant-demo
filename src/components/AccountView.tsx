import { useState } from 'react';
import {
  CalendarClock,
  Check,
  MapPin,
  Pencil,
  Phone,
  ReceiptText,
  RotateCcw,
  User,
} from 'lucide-react';
import {
  OrderRecord,
  ReservationRecord,
  UserProfile,
} from '../types/restaurant';
import { formatIQD } from '../utils/restaurantStorage';

interface AccountViewProps {
  profile: UserProfile;
  orders: OrderRecord[];
  reservations: ReservationRecord[];
  onSaveProfile: (profile: UserProfile) => void;
  onReorder: (order: OrderRecord) => void;
}

export function AccountView({
  profile,
  orders,
  reservations,
  onSaveProfile,
  onReorder,
}: AccountViewProps) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(profile.name);
  const [phone, setPhone] = useState(profile.phone);
  const [address, setAddress] = useState(profile.address);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile({
      name: name.trim() || profile.name,
      phone: phone.trim() || profile.phone,
      address: address.trim() || profile.address,
    });
    setEditing(false);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 pt-6 pb-8 space-y-6">
      {/* Profile Card */}
      <section className="rounded-3xl bg-[#161513] border border-white/[0.08] p-5 space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-[#d9a441]/15 border border-[#d9a441]/30 flex items-center justify-center text-[#d9a441] shrink-0">
              <User className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg font-extrabold text-[#F6F1E7]">
                {profile.name}
              </h1>
              <p className="text-xs text-[#7F776B]">عضو ذوق · حساب تجريبي</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setEditing((v) => !v)}
            className="min-h-[40px] px-3 py-1.5 rounded-xl bg-[#22201C] border border-white/[0.08] text-xs font-bold text-[#F6F1E7] hover:border-[#d9a441]/40 flex items-center gap-1.5 cursor-pointer shrink-0"
          >
            <Pencil className="w-3.5 h-3.5 text-[#d9a441]" />
            <span>{editing ? 'إلغاء' : 'تعديل'}</span>
          </button>
        </div>

        {editing ? (
          <form
            onSubmit={handleSave}
            className="space-y-3 pt-2 border-t border-white/[0.06]"
          >
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="الاسم"
              className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#0e0e0e] border border-white/[0.09] text-sm text-[#F6F1E7] focus:outline-none focus:border-[#d9a441]"
            />
            <input
              type="tel"
              dir="ltr"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="رقم الهاتف"
              className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#0e0e0e] border border-white/[0.09] text-sm text-[#F6F1E7] text-right focus:outline-none focus:border-[#d9a441]"
            />
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="العنوان"
              className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#0e0e0e] border border-white/[0.09] text-sm text-[#F6F1E7] focus:outline-none focus:border-[#d9a441]"
            />
            <button
              type="submit"
              className="min-h-[44px] px-5 py-2 rounded-xl bg-[#d9a441] text-[#0e0e0e] text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Check className="w-4 h-4" />
              <span>حفظ البيانات</span>
            </button>
          </form>
        ) : (
          <div className="space-y-2 pt-2 border-t border-white/[0.06] text-xs text-[#B5ACA0]">
            <div className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-[#d9a441] shrink-0" />
              <span dir="ltr">{profile.phone}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#d9a441] shrink-0" />
              <span>{profile.address}</span>
            </div>
          </div>
        )}
      </section>

      {/* Past Orders */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-extrabold text-[#F6F1E7] flex items-center gap-2">
            <ReceiptText className="w-4 h-4 text-[#d9a441]" />
            <span>طلباتي السابقة</span>
          </h2>
          <span className="text-xs text-[#7F776B] tabular-nums">
            {orders.length} طلبات
          </span>
        </div>

        <div className="space-y-3">
          {orders.map((order) => (
            <div
              key={order.id}
              className="rounded-2xl bg-[#161513] border border-white/[0.08] p-4 space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-extrabold text-[#F6F1E7] tabular-nums">
                    {order.id}
                  </span>
                  <span className="text-[#7F776B]" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-[#7F776B]">{order.dateLabel}</span>
                </div>
                <span className="text-xs font-bold text-[#d9a441]">
                  {order.status}
                </span>
              </div>

              <p className="text-xs text-[#B5ACA0] leading-relaxed">
                {order.itemsSummary}
              </p>

              <div className="pt-2.5 border-t border-white/[0.06] flex items-center justify-between gap-3">
                <span className="text-sm font-extrabold text-[#F6F1E7] tabular-nums">
                  {formatIQD(order.total)}
                </span>

                <button
                  type="button"
                  onClick={() => onReorder(order)}
                  className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-[#22201C] hover:bg-[#2B2823] border border-[#d9a441]/30 text-xs font-bold text-[#d9a441] flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>إعادة الطلب</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Reservations List */}
      {reservations.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-base font-extrabold text-[#F6F1E7] flex items-center gap-2">
            <CalendarClock className="w-4 h-4 text-[#d9a441]" />
            <span>حجوزات الطاولات</span>
          </h2>

          <div className="space-y-2.5">
            {reservations.map((res) => (
              <div
                key={res.id}
                className="rounded-2xl bg-[#161513] border border-white/[0.08] p-4 flex items-center justify-between gap-3 text-xs"
              >
                <div className="space-y-1">
                  <div className="font-bold text-[#F6F1E7]">
                    {res.date} · {res.time}
                  </div>
                  <div className="text-[#7F776B]">
                    {res.guests} أشخاص · {res.seating}
                  </div>
                </div>
                <span className="font-bold text-[#d9a441] tabular-nums">
                  {res.id}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
