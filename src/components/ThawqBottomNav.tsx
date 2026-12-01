import {
  Home,
  UtensilsCrossed,
  ShoppingBag,
  CalendarClock,
  User,
} from 'lucide-react';
import { TabId } from '../types/restaurant';

interface ThawqBottomNavProps {
  activeTab: TabId;
  cartCount: number;
  onChangeTab: (tab: TabId) => void;
}

const TABS: { id: TabId; label: string; Icon: typeof Home }[] = [
  { id: 'home', label: 'الرئيسية', Icon: Home },
  { id: 'menu', label: 'القائمة', Icon: UtensilsCrossed },
  { id: 'cart', label: 'السلة', Icon: ShoppingBag },
  { id: 'reservation', label: 'الحجز', Icon: CalendarClock },
  { id: 'account', label: 'حسابي', Icon: User },
];

export function ThawqBottomNav({
  activeTab,
  cartCount,
  onChangeTab,
}: ThawqBottomNavProps) {
  return (
    <div className="fixed bottom-3 inset-x-3 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 sm:w-full sm:max-w-md z-40 pb-safe pointer-events-none">
      <nav
        aria-label="التنقل الرئيسي"
        className="pointer-events-auto rounded-2xl bg-[#161513]/82 backdrop-blur-xl border border-white/[0.1] shadow-2xl shadow-black/80 px-1.5"
      >
        <div className="grid grid-cols-5 h-16 items-center">
          {TABS.map(({ id, label, Icon }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onChangeTab(id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative min-h-[46px] h-12 rounded-xl flex flex-col items-center justify-center gap-1 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#d9a441] ${
                  isActive
                    ? 'text-[#d9a441] bg-white/[0.06]'
                    : 'text-[#8A8275] hover:text-[#F6F1E7]'
                }`}
              >
                <div className="relative flex items-center justify-center">
                  <Icon
                    className={`w-[20px] h-[20px] transition-transform duration-200 ${
                      isActive ? 'scale-105 stroke-[2.2]' : 'stroke-[1.75]'
                    }`}
                  />
                  {id === 'cart' && cartCount > 0 && (
                    <span className="absolute -top-1.5 -left-2.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#d9a441] text-[#0e0e0e] text-[10px] font-extrabold flex items-center justify-center tabular-nums shadow-sm">
                      {cartCount > 99 ? '99+' : cartCount}
                    </span>
                  )}
                </div>

                <span className="text-[11px] font-bold tracking-tight whitespace-nowrap leading-none">
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
