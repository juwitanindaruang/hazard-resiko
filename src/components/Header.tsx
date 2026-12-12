import type { AppTab } from '../types';

interface HeaderProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  onJumpToSimulator: () => void;
  onOpenGasModal: () => void;
}

export function Header({
  activeTab,
  onSelectTab,
  onJumpToSimulator,
  onOpenGasModal,
}: HeaderProps) {
  const navItems: { label: string; active: boolean; onClick: () => void }[] = [
    {
      label: 'Modul Obby',
      active: activeTab === 'modul',
      onClick: () => onSelectTab('modul'),
    },
    {
      label: 'Simulator',
      active: false,
      onClick: onJumpToSimulator,
    },
    {
      label: 'Quiz 50 Soal',
      active: activeTab === 'quiz',
      onClick: () => onSelectTab('quiz'),
    },
    {
      label: 'Leaderboard',
      active: activeTab === 'leaderboard',
      onClick: () => onSelectTab('leaderboard'),
    },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b-2 border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => onSelectTab('modul')}
          className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 rounded"
        >
          Roblox Nurse K3
        </button>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Navigasi Utama"
          className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-600"
        >
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={item.onClick}
              className={`py-1.5 whitespace-nowrap shrink-0 transition-colors border-b-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                item.active
                  ? 'text-sky-700 border-sky-600'
                  : 'border-transparent hover:text-slate-900 hover:border-slate-300'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenGasModal}
            className="voxel-btn px-4 py-2 text-xs sm:text-sm font-bold text-white bg-sky-600 hover:bg-sky-700 rounded-lg border-2 border-sky-800 shadow-[0_3px_0_#075985] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
          >
            Kode Apps Script
          </button>
        </div>
      </div>

      {/* Mobile compact single-row tab strip (within 15% mobile sticky cap) */}
      <div className="md:hidden border-t border-slate-200 bg-slate-50 px-3 py-1.5 flex items-center justify-between gap-1 overflow-x-auto">
        {navItems.map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={item.onClick}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md whitespace-nowrap shrink-0 transition-colors ${
              item.active
                ? 'bg-sky-600 text-white'
                : 'text-slate-700 hover:bg-slate-200'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </header>
  );
}
