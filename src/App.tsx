import { useState } from 'react';
import { GasExportModal } from './components/GasExportModal';
import { Header } from './components/Header';
import { LeaderboardPanel } from './components/LeaderboardPanel';
import { ModulObbyTab } from './components/ModulObbyTab';
import { QuizTab } from './components/QuizTab';
import type { AppTab } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('modul');
  const [gasModalOpen, setGasModalOpen] = useState(false);
  const [leaderboardRefresh, setLeaderboardRefresh] = useState(0);

  const handleJumpToSimulator = () => {
    setActiveTab('modul');
    window.setTimeout(() => {
      const el = document.getElementById('mini-obby-simulator');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onJumpToSimulator={handleJumpToSimulator}
        onOpenGasModal={() => setGasModalOpen(true)}
      />

      <main className="flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-6 py-7 sm:py-9">
        {activeTab === 'modul' && (
          <ModulObbyTab
            onStartQuiz={() => setActiveTab('quiz')}
            onJumpToSimulator={handleJumpToSimulator}
          />
        )}

        {activeTab === 'quiz' && (
          <QuizTab
            onScoreSaved={() => setLeaderboardRefresh((n) => n + 1)}
            onViewLeaderboard={() => setActiveTab('leaderboard')}
          />
        )}

        {activeTab === 'leaderboard' && (
          <LeaderboardPanel
            refreshSignal={leaderboardRefresh}
            onStartQuiz={() => setActiveTab('quiz')}
          />
        )}
      </main>

      <footer className="border-t-2 border-slate-200 bg-white mt-12">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600">
          <div className="text-center sm:text-left space-y-0.5">
            <div className="font-display font-bold text-slate-900 text-sm">
              Risiko dan Hazard dalam Asuhan Keperawatan
            </div>
            <div>Institut Kesehatan Rajawali · Bandung · dr. Juwita Ninda Suherman, M.Kes</div>
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setActiveTab('modul')}
              className="hover:text-slate-900 font-semibold transition-colors"
            >
              Modul Obby
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('quiz')}
              className="hover:text-slate-900 font-semibold transition-colors"
            >
              Quiz 50 Soal
            </button>
            <button
              type="button"
              onClick={() => setGasModalOpen(true)}
              className="hover:text-sky-700 text-sky-700 font-semibold transition-colors"
            >
              Ekspor Code.gs & Index.html
            </button>
          </div>
        </div>
      </footer>

      <GasExportModal open={gasModalOpen} onClose={() => setGasModalOpen(false)} />
    </div>
  );
}
