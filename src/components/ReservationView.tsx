import { useState } from 'react';
import {
  CalendarDays,
  CheckCircle2,
  Clock,
  Minus,
  Plus,
  Users,
} from 'lucide-react';
import { motion } from 'motion/react';
import { ReservationRecord, UserProfile } from '../types/restaurant';

interface ReservationViewProps {
  profile: UserProfile;
  onConfirmReservation: (record: ReservationRecord) => void;
}

const TIME_SLOTS = [
  '1:30 م',
  '3:00 م',
  '6:00 م',
  '7:30 م',
  '9:00 م',
  '10:30 م',
];

const SEATING_OPTIONS = ['صالة داخلية', 'تراس خارجي', 'قسم العائلات'];

function getTodayISO(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function ReservationView({
  profile,
  onConfirmReservation,
}: ReservationViewProps) {
  const [guests, setGuests] = useState(4);
  const [date, setDate] = useState(getTodayISO());
  const [time, setTime] = useState('7:30 م');
  const [seating, setSeating] = useState('صالة داخلية');
  const [name, setName] = useState(profile.name);
  const [phone, setPhone] = useState(profile.phone);
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState<ReservationRecord | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!date || !time || !name.trim() || !phone.trim()) {
      setError('يرجى تحديد التاريخ والوقت وإدخال الاسم ورقم الهاتف.');
      return;
    }

    const record: ReservationRecord = {
      id: `RES-${Math.floor(1000 + Math.random() * 9000)}`,
      guests,
      date,
      time,
      seating,
      name: name.trim(),
      phone: phone.trim(),
      createdAt: 'الآن',
    };

    onConfirmReservation(record);
    setConfirmed(record);
    setError('');
  };

  if (confirmed) {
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
              تم تأكيد حجز الطاولة (نموذج تجريبي)
            </h1>
            <p className="text-xs text-[#B5ACA0] leading-relaxed">
              نموذج حجز تفاعلي محفوظ محلياً في المتصفح — نسعد بخدمتكم في مطعم
              ذوق، المنصور.
            </p>
          </div>

          <div className="rounded-2xl bg-[#0e0e0e] border border-white/[0.07] p-4 text-right space-y-2.5 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-[#7F776B]">رمز الحجز</span>
              <span className="font-extrabold text-[#d9a441] tabular-nums">
                {confirmed.id}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#7F776B]">عدد الأشخاص</span>
              <span className="font-bold text-[#F6F1E7] tabular-nums">
                {confirmed.guests} أشخاص
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#7F776B]">التاريخ والوقت</span>
              <span className="font-bold text-[#F6F1E7] tabular-nums">
                {confirmed.date} · {confirmed.time}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#7F776B]">الموقع</span>
              <span className="font-bold text-[#F6F1E7]">
                {confirmed.seating}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#7F776B]">باسم</span>
              <span className="font-bold text-[#F6F1E7]">{confirmed.name}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setConfirmed(null)}
            className="w-full min-h-[46px] px-5 py-2.5 rounded-xl bg-[#d9a441] hover:bg-[#e5b454] text-[#0e0e0e] text-sm font-extrabold transition-colors cursor-pointer"
          >
            حجز طاولة أخرى
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto px-4 sm:px-6 pt-6 pb-8 space-y-5">
      <div>
        <h1 className="text-2xl font-black text-[#F6F1E7]">حجز طاولة</h1>
        <p className="text-xs text-[#B5ACA0] mt-1">
          اختر عدد الأشخاص والموعد المناسب لأمسية مميزة في مطعم ذوق
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-3xl bg-[#161513] border border-white/[0.08] p-5 sm:p-6 space-y-5"
      >
        {/* Number of Guests */}
        <div className="space-y-2.5">
          <label className="text-xs font-bold text-[#F6F1E7] flex items-center gap-1.5">
            <Users className="w-4 h-4 text-[#d9a441]" />
            <span>عدد الأشخاص</span>
          </label>

          <div className="flex items-center justify-between gap-3 bg-[#0e0e0e] border border-white/[0.08] rounded-xl p-2">
            <button
              type="button"
              onClick={() => setGuests((g) => Math.max(1, g - 1))}
              aria-label="تقليل عدد الأشخاص"
              className="w-11 h-11 rounded-lg bg-[#1E1C18] hover:bg-[#2A2721] flex items-center justify-center text-[#F6F1E7] cursor-pointer"
            >
              <Minus className="w-4 h-4" />
            </button>

            <span className="text-base font-extrabold text-[#d9a441] tabular-nums">
              {guests} {guests === 1 ? 'شخص' : guests <= 10 ? 'أشخاص' : 'شخصاً'}
            </span>

            <button
              type="button"
              onClick={() => setGuests((g) => Math.min(16, g + 1))}
              aria-label="زيادة عدد الأشخاص"
              className="w-11 h-11 rounded-lg bg-[#1E1C18] hover:bg-[#2A2721] flex items-center justify-center text-[#F6F1E7] cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Date */}
        <div className="space-y-2">
          <label
            htmlFor="res-date"
            className="text-xs font-bold text-[#F6F1E7] flex items-center gap-1.5"
          >
            <CalendarDays className="w-4 h-4 text-[#d9a441]" />
            <span>التاريخ</span>
          </label>
          <input
            id="res-date"
            type="date"
            min={getTodayISO()}
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-[#0e0e0e] border border-white/[0.09] text-sm text-[#F6F1E7] tabular-nums focus:outline-none focus:border-[#d9a441] [color-scheme:dark]"
          />
        </div>

        {/* Time Slots */}
        <div className="space-y-2.5">
          <span className="text-xs font-bold text-[#F6F1E7] flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-[#d9a441]" />
            <span>الوقت</span>
          </span>
          <div className="grid grid-cols-3 gap-2">
            {TIME_SLOTS.map((slot) => {
              const active = time === slot;
              return (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setTime(slot)}
                  className={`min-h-[44px] px-3 py-2 rounded-xl text-xs font-bold border transition-all tabular-nums cursor-pointer ${
                    active
                      ? 'bg-[#d9a441] text-[#0e0e0e] border-[#d9a441]'
                      : 'bg-[#0e0e0e] text-[#F6F1E7] border-white/[0.08] hover:border-[#d9a441]/40'
                  }`}
                >
                  {slot}
                </button>
              );
            })}
          </div>
        </div>

        {/* Seating Area */}
        <div className="space-y-2">
          <span className="block text-xs font-bold text-[#F6F1E7]">
            تفضيل الجلسة
          </span>
          <div className="grid grid-cols-3 gap-2">
            {SEATING_OPTIONS.map((opt) => {
              const active = seating === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setSeating(opt)}
                  className={`min-h-[42px] px-2.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer truncate ${
                    active
                      ? 'bg-[#d9a441]/15 text-[#d9a441] border-[#d9a441]'
                      : 'bg-[#0e0e0e] text-[#B5ACA0] border-white/[0.08] hover:border-white/20'
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>

        {/* Contact Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <div className="space-y-1.5">
            <label
              htmlFor="res-name"
              className="block text-xs font-bold text-[#F6F1E7]"
            >
              الاسم
            </label>
            <input
              id="res-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#0e0e0e] border border-white/[0.09] text-sm text-[#F6F1E7] focus:outline-none focus:border-[#d9a441]"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="res-phone"
              className="block text-xs font-bold text-[#F6F1E7]"
            >
              رقم الهاتف
            </label>
            <input
              id="res-phone"
              type="tel"
              dir="ltr"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#0e0e0e] border border-white/[0.09] text-sm text-[#F6F1E7] text-right focus:outline-none focus:border-[#d9a441]"
            />
          </div>
        </div>

        {error && (
          <p className="text-xs font-semibold text-rose-400" role="alert">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-[#d9a441] hover:bg-[#e5b454] active:scale-[0.98] text-[#0e0e0e] text-sm font-extrabold transition-all shadow-lg shadow-[#d9a441]/15 cursor-pointer"
        >
          تأكيد الحجز
        </button>
      </form>
    </div>
  );
}
