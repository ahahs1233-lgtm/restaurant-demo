import React from 'react';
import { Heart, Home, LayoutGrid, ShoppingBag, User } from 'lucide-react';
import { Language, ScreenId } from '../types/store';
import { UI_TEXT } from '../data/translations';

interface BottomNavProps {
  lang: Language;
  activeScreen: ScreenId;
  cartCount: number;
  favoritesCount: number;
  onNavigate: (screen: ScreenId) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  lang,
  activeScreen,
  cartCount,
  favoritesCount,
  onNavigate,
}) => {
  const t = UI_TEXT[lang];

  const tabs: {
    id: ScreenId;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: number;
  }[] = [
    { id: 'home', label: t.home, icon: Home },
    { id: 'categories', label: t.categories, icon: LayoutGrid },
    { id: 'cart', label: t.cart, icon: ShoppingBag, badge: cartCount },
    { id: 'favorites', label: t.favorites, icon: Heart, badge: favoritesCount },
    { id: 'profile', label: t.profile, icon: User },
  ];

  return (
    <nav
      aria-label="Mobile Navigation"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#ECE8E0] pb-safe"
    >
      <div className="grid grid-cols-5 items-center h-14 max-w-lg mx-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive =
            activeScreen === tab.id ||
            (tab.id === 'categories' && activeScreen === 'product') ||
            (tab.id === 'cart' && activeScreen === 'checkout');

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onNavigate(tab.id)}
              className={`relative flex flex-col items-center justify-center h-full gap-0.5 transition-colors cursor-pointer ${
                isActive ? 'text-[#111111]' : 'text-[#78746D] hover:text-[#111111]'
              }`}
            >
              <div className="relative">
                <Icon
                  className={`w-[20px] h-[20px] transition-transform duration-150 ${
                    isActive ? 'stroke-[2.2] text-[#111111]' : 'stroke-[1.7]'
                  }`}
                />
                {typeof tab.badge === 'number' && tab.badge > 0 && (
                  <span className="absolute -top-1.5 -end-2 min-w-[16px] h-[16px] px-1 rounded-full bg-[#C6A152] text-[#111111] text-[9px] font-extrabold flex items-center justify-center tabular-nums">
                    {tab.badge}
                  </span>
                )}
              </div>
              <span
                className={`text-[10px] leading-none whitespace-nowrap ${
                  isActive ? 'font-bold text-[#111111]' : 'font-medium'
                }`}
              >
                {tab.label}
              </span>
              {isActive && (
                <span className="absolute top-0 w-6 h-[2px] rounded-full bg-[#C6A152]" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
