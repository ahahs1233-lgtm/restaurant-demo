import { TabId } from '../types/restaurant';

interface ThawqHeaderProps {
  activeTab: TabId;
  onSelectHome: () => void;
}

export function ThawqHeader({ activeTab, onSelectHome }: ThawqHeaderProps) {
  const isHome = activeTab === 'home';

  return (
    <header
      className={`z-30 h-[50px] transition-colors duration-300 ${
        isHome
          ? 'fixed top-0 inset-x-0 bg-[#0e0e0e]/45 backdrop-blur-md border-b border-white/[0.06]'
          : 'sticky top-0 bg-[#0e0e0e]/90 backdrop-blur-md border-b border-white/[0.07]'
      }`}
    >
      <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onSelectHome}
          className="flex items-center gap-2 text-right cursor-pointer focus-visible:outline-2 focus-visible:outline-[#d9a441] rounded-lg shrink-0"
        >
          <span className="text-lg font-black tracking-tight text-[#F6F1E7] whitespace-nowrap">
            ذوق
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#d9a441]" aria-hidden="true" />
        </button>

        <div className="text-[11px] font-semibold text-[#d9a441] bg-[#0e0e0e]/60 border border-[#d9a441]/30 px-2.5 py-1 rounded-lg whitespace-nowrap shrink-0">
          نموذج تجريبي من أحمد ديجتل
        </div>
      </div>
    </header>
  );
}
