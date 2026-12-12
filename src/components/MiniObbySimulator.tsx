import { useState } from 'react';
import {
  CheckCircle2,
  Heart,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Volume2,
  VolumeX,
  ArrowRight,
  Trophy,
} from 'lucide-react';
import { OBBY_STAGES } from '../data/k3Modules';
import type { ObbyChoice } from '../types';
import { soundEngine } from '../utils/sound';

function BlockyNurseSprite({ state }: { state: 'idle' | 'safe' | 'hurt' }) {
  const visorColor = state === 'hurt' ? '#EF4444' : state === 'safe' ? '#10B981' : '#38BDF8';
  return (
    <svg
      viewBox="0 0 64 64"
      className={`w-12 h-12 sm:w-14 sm:h-14 transition-transform duration-200 ${
        state === 'safe' ? '-translate-y-1.5' : state === 'hurt' ? 'rotate-6' : ''
      }`}
      aria-hidden="true"
    >
      {/* Nurse Cap */}
      <rect x="20" y="4" width="24" height="8" rx="1.5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
      <rect x="30" y="6" width="4" height="4" fill="#DC2626" />
      <rect x="28" y="8" width="8" height="2" fill="#DC2626" />
      {/* Head */}
      <rect x="18" y="12" width="28" height="20" rx="3" fill="#FCD5B5" stroke="#0F172A" strokeWidth="2.5" />
      {/* Eyes */}
      <rect x="24" y="18" width="4" height="4" rx="0.5" fill="#0F172A" />
      <rect x="36" y="18" width="4" height="4" rx="0.5" fill="#0F172A" />
      {/* Mask */}
      <rect x="22" y="23" width="20" height="7" rx="1.5" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.5" />
      {/* Scrubs Torso */}
      <rect x="16" y="34" width="32" height="18" rx="2.5" fill="#0284C7" stroke="#0F172A" strokeWidth="2.5" />
      {/* K3 Shield Emblem */}
      <rect x="28" y="38" width="8" height="8" rx="1.5" fill={visorColor} stroke="#0F172A" strokeWidth="1.5" />
      {/* Arms */}
      <rect x="8" y="35" width="7" height="14" rx="2" fill="#38BDF8" stroke="#0F172A" strokeWidth="2.5" />
      <rect x="49" y="35" width="7" height="14" rx="2" fill="#38BDF8" stroke="#0F172A" strokeWidth="2.5" />
      {/* Legs */}
      <rect x="19" y="52" width="10" height="9" rx="1.5" fill="#1E3A8A" stroke="#0F172A" strokeWidth="2.5" />
      <rect x="35" y="52" width="10" height="9" rx="1.5" fill="#1E3A8A" stroke="#0F172A" strokeWidth="2.5" />
    </svg>
  );
}

export function MiniObbySimulator() {
  const [stageIdx, setStageIdx] = useState(0);
  const [hp, setHp] = useState(3);
  const [score, setScore] = useState(0);
  const [completedStages, setCompletedStages] = useState<number[]>([]);
  const [selectedChoice, setSelectedChoice] = useState<ObbyChoice | null>(null);
  const [spriteState, setSpriteState] = useState<'idle' | 'safe' | 'hurt'>('idle');
  const [finished, setFinished] = useState(false);
  const [muted, setMuted] = useState(false);

  const currentStage = OBBY_STAGES[stageIdx];

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    soundEngine.muted = next;
  };

  const handleChoose = (choice: ObbyChoice) => {
    if (selectedChoice) return;
    setSelectedChoice(choice);

    if (choice.isSafe) {
      soundEngine.playCorrect();
      setSpriteState('safe');
      setScore((prev) => prev + choice.points);
      setCompletedStages((prev) =>
        prev.includes(currentStage.stage) ? prev : [...prev, currentStage.stage]
      );
    } else {
      soundEngine.playWrong();
      setSpriteState('hurt');
      setHp((prev) => Math.max(0, prev - 1));
    }
  };

  const handleNext = () => {
    soundEngine.playStep();
    if (hp <= 0 || stageIdx >= OBBY_STAGES.length - 1) {
      setFinished(true);
      if (hp > 0) soundEngine.playComplete();
      return;
    }
    setStageIdx((prev) => prev + 1);
    setSelectedChoice(null);
    setSpriteState('idle');
  };

  const handleRetryStage = () => {
    soundEngine.playStep();
    setSelectedChoice(null);
    setSpriteState('idle');
  };

  const handleResetAll = () => {
    soundEngine.playStep();
    setStageIdx(0);
    setHp(3);
    setScore(0);
    setCompletedStages([]);
    setSelectedChoice(null);
    setSpriteState('idle');
    setFinished(false);
  };

  const hpStatusLabel =
    hp === 3 ? 'Aman (3/3)' : hp === 2 ? 'Waspada (2/3)' : hp === 1 ? 'Kritis (1/3)' : 'Terpajan (0/3)';

  return (
    <section id="mini-obby-simulator" className="scroll-mt-24">
      <div className="voxel-card overflow-hidden">
        {/* Simulator Top HUD */}
        <div className="bg-slate-900 text-white px-5 py-4 sm:px-6 flex flex-wrap items-center justify-between gap-4 border-b-2 border-slate-800">
          <div>
            <p className="text-xs text-sky-300 font-semibold">
              Simulasi Interaktif · 8 Checkpoint Zona Bahaya
            </p>
            <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white">
              Mini Obby Simulator — Tindakan Aman Perawat
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm font-mono-data">
            <div className="flex items-center gap-1.5 text-rose-300">
              <Heart className="w-4 h-4 fill-rose-500 text-rose-500" />
              <span>Nyawa K3: {hpStatusLabel}</span>
            </div>
            <span className="text-slate-600" aria-hidden="true">|</span>
            <div className="flex items-center gap-1.5 text-emerald-300">
              <ShieldCheck className="w-4 h-4" />
              <span>Skor Obby: {score}</span>
            </div>
            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? 'Aktifkan suara' : 'Bisukan suara'}
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors"
            >
              {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Visual Roblox Obby Block Track */}
        <div className="bg-slate-100 stud-strip px-5 py-6 sm:px-6 border-b-2 border-slate-200 overflow-x-auto">
          <div className="min-w-[640px] flex items-end justify-between gap-2 pt-8 pb-2">
            {OBBY_STAGES.map((st, idx) => {
              const isCurrent = !finished && idx === stageIdx;
              const isCleared = completedStages.includes(st.stage);
              const isLocked = idx > stageIdx && !isCleared;

              let tileColor = 'bg-white border-slate-300 shadow-[0_4px_0_#CBD5E1] text-slate-700';
              if (isCleared) {
                tileColor = 'bg-emerald-500 border-emerald-700 shadow-[0_4px_0_#047857] text-white';
              } else if (isCurrent) {
                tileColor =
                  spriteState === 'hurt'
                    ? 'bg-rose-500 border-rose-700 shadow-[0_4px_0_#BE123C] text-white'
                    : 'bg-sky-600 border-sky-800 shadow-[0_4px_0_#075985] text-white';
              }

              return (
                <div key={st.stage} className="flex-1 flex flex-col items-center relative">
                  {isCurrent && (
                    <div className="absolute -top-12 left-1/2 -translate-x-1/2">
                      <BlockyNurseSprite state={spriteState} />
                    </div>
                  )}
                  <div
                    className={`w-full py-2.5 px-2 rounded-lg border-2 text-center transition-transform duration-200 ${tileColor} ${
                      isLocked ? 'opacity-65' : ''
                    }`}
                  >
                    <div className="font-mono-data text-xs font-bold">CP {st.stage}</div>
                    <div className="text-[11px] font-medium truncate mt-0.5">
                      {isCleared ? 'Aman' : isCurrent ? 'Aktif' : 'Tunggu'}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Main Stage Interaction Body */}
        <div className="p-5 sm:p-6">
          {finished ? (
            <div className="max-w-2xl mx-auto text-center py-6 space-y-5">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-sky-50 border-2 border-sky-200 text-sky-700 mx-auto">
                {hp > 0 ? <Trophy className="w-8 h-8" /> : <ShieldAlert className="w-8 h-8 text-rose-600" />}
              </div>
              <div>
                <h4 className="font-display text-2xl font-bold text-slate-900">
                  {hp > 0
                    ? 'Obby Selesai — Semua Zona Bahaya Berhasil Dilewati'
                    : 'Simulasi Berhenti — Nyawa K3 Habis'}
                </h4>
                <p className="text-slate-600 mt-2 text-sm sm:text-base">
                  Checkpoint aman diselesaikan:{' '}
                  <strong className="font-mono-data text-slate-900">
                    {completedStages.length}/{OBBY_STAGES.length}
                  </strong>{' '}
                  · Total skor Obby:{' '}
                  <strong className="font-mono-data text-sky-700">{score} poin</strong> · Sisa Nyawa K3:{' '}
                  <strong className="font-mono-data text-slate-900">{hp}/3</strong>.
                </p>
              </div>
              <button
                type="button"
                onClick={handleResetAll}
                className="voxel-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm border-2 border-sky-800 shadow-[0_3px_0_#075985]"
              >
                <RotateCcw className="w-4 h-4" />
                Ulangi Mini Obby Simulator
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left: Scenario Briefing */}
              <div className="lg:col-span-5 space-y-4">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500">
                  <span className="font-mono-data text-sky-700">
                    Checkpoint {currentStage.stage} dari {OBBY_STAGES.length}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{currentStage.hazardCategory}</span>
                  <span aria-hidden="true">·</span>
                  <span>{currentStage.slideRef}</span>
                </div>

                <h4 className="font-display text-xl font-bold text-slate-900 leading-snug">
                  {currentStage.zoneName}
                </h4>

                <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed bg-slate-50 border border-slate-200 rounded-xl p-4">
                  {currentStage.scenario}
                </p>

                <button
                  type="button"
                  onClick={handleResetAll}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset Simulator dari Checkpoint 1
                </button>
              </div>

              {/* Right: Action Block Choices */}
              <div className="lg:col-span-7 space-y-3">
                <div className="text-xs font-semibold text-slate-500">
                  Pilih tindakan perawat paling aman untuk melompat ke checkpoint berikutnya:
                </div>

                <div className="space-y-3">
                  {currentStage.choices.map((choice, idx) => {
                    const letter = String.fromCharCode(65 + idx);
                    const isPicked = selectedChoice?.id === choice.id;

                    let btnStyle =
                      'bg-white hover:bg-sky-50 border-slate-300 hover:border-sky-500 shadow-[0_3px_0_#CBD5E1] text-slate-800';
                    if (selectedChoice) {
                      if (choice.isSafe) {
                        btnStyle =
                          'bg-emerald-50 border-emerald-600 shadow-[0_3px_0_#059669] text-emerald-950';
                      } else if (isPicked && !choice.isSafe) {
                        btnStyle =
                          'bg-rose-50 border-rose-600 shadow-[0_3px_0_#DC2626] text-rose-950';
                      } else {
                        btnStyle = 'bg-slate-50 border-slate-200 text-slate-400 shadow-none';
                      }
                    }

                    return (
                      <button
                        key={choice.id}
                        type="button"
                        disabled={Boolean(selectedChoice)}
                        onClick={() => handleChoose(choice)}
                        className={`voxel-btn w-full text-left p-4 rounded-xl border-2 flex items-start gap-3.5 transition-colors ${btnStyle}`}
                      >
                        <span className="font-mono-data w-7 h-7 rounded-md bg-slate-900 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                          {letter}
                        </span>
                        <span className="text-sm leading-relaxed font-medium">{choice.label}</span>
                      </button>
                    );
                  })}
                </div>

                {selectedChoice && (
                  <div
                    className={`mt-4 p-4 rounded-xl border-2 space-y-3 ${
                      selectedChoice.isSafe
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                        : 'bg-rose-50 border-rose-300 text-rose-950'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      {selectedChoice.isSafe ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                      ) : (
                        <ShieldAlert className="w-5 h-5 text-rose-700 shrink-0 mt-0.5" />
                      )}
                      <div className="space-y-1">
                        <p className="font-display font-bold text-sm">
                          {selectedChoice.isSafe
                            ? `Tindakan Aman (+${selectedChoice.points} Poin Obby)`
                            : 'Tindakan Berisiko (−1 Nyawa K3)'}
                        </p>
                        <p className="text-sm leading-relaxed">{selectedChoice.feedback}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      {!selectedChoice.isSafe && hp > 0 && (
                        <button
                          type="button"
                          onClick={handleRetryStage}
                          className="voxel-btn px-4 py-2 rounded-lg bg-white hover:bg-slate-100 text-slate-900 font-bold text-xs border-2 border-slate-300 shadow-[0_2px_0_#CBD5E1]"
                        >
                          Coba Ulang Checkpoint Ini
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={handleNext}
                        className="voxel-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs border-2 border-slate-950 shadow-[0_2px_0_#020617]"
                      >
                        {hp <= 0 || stageIdx === OBBY_STAGES.length - 1
                          ? 'Lihat Hasil Obby'
                          : `Lanjut ke Checkpoint ${stageIdx + 2}`}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
