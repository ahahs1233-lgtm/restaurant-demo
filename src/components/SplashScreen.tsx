import React from 'react';
import { Language } from '../types/store';
import { UI_TEXT } from '../data/translations';

interface SplashScreenProps {
  visible: boolean;
  lang: Language;
  onDismiss: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ visible, lang, onDismiss }) => {
  if (!visible) return null;
  const t = UI_TEXT[lang];

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FFFFFF] px-6 transition-opacity duration-500"
      role="dialog"
      aria-label="ATHAR"
    >
      <div className="flex flex-col items-center text-center animate-[fadeIn_0.5s_ease-out]">
        <div className="w-16 h-16 rounded-2xl border border-[#C6A152]/40 bg-[#FAF9F6] flex items-center justify-center shadow-sm mb-6">
          <span className="font-editorial text-3xl font-semibold text-[#111111] tracking-tight">
            A
          </span>
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight text-[#111111]">
          {t.brandName}
        </h1>
        <p className="font-editorial text-sm tracking-[0.28em] text-[#8E6D28] uppercase mt-1">
          ATHAR FASHION HOUSE
        </p>
        <div className="w-10 h-[1px] bg-[#C6A152] my-5" />
        <p className="text-sm text-[#5A5853] font-medium max-w-xs">
          {t.tagline}
        </p>
      </div>

      <button
        type="button"
        onClick={onDismiss}
        className="mt-12 px-5 py-2 text-xs font-semibold text-[#5A5853] hover:text-[#111111] transition-colors min-h-[40px]"
      >
        {t.skip}
      </button>
    </div>
  );
};
