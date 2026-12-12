import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Flame,
  Play,
  RotateCcw,
  Save,
  Shuffle,
  Trophy,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import { APP_IMAGES, AVATAR_RANKS, getRankByScore } from '../data/k3Modules';
import { QUIZ_QUESTIONS } from '../data/quizQuestions';
import type { OptionKey, QuizAnswerRecord, QuizQuestion } from '../types';
import { submitQuizScore } from '../utils/gasBridge';
import { soundEngine } from '../utils/sound';

const QUESTION_DURATION = 25;
const BASE_POINTS = 1000;
const OPTION_KEYS: OptionKey[] = ['A', 'B', 'C', 'D', 'E'];

interface PreparedQuestion {
  original: QuizQuestion;
  displayOptions: Record<OptionKey, string>;
  displayAnswer: OptionKey;
}

interface QuizTabProps {
  onScoreSaved: () => void;
  onViewLeaderboard: () => void;
}

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function prepareQuestions(shuffleQ: boolean, shuffleOpts: boolean): PreparedQuestion[] {
  const ordered = shuffleQ ? shuffleArray(QUIZ_QUESTIONS) : [...QUIZ_QUESTIONS];

  return ordered.map((q) => {
    if (!shuffleOpts) {
      return {
        original: q,
        displayOptions: q.options,
        displayAnswer: q.answer,
      };
    }

    const entries = shuffleArray(
      OPTION_KEYS.map((k) => ({ key: k, text: q.options[k], isCorrect: k === q.answer }))
    );

    const displayOptions = {} as Record<OptionKey, string>;
    let displayAnswer: OptionKey = 'A';

    entries.forEach((entry, idx) => {
      const targetKey = OPTION_KEYS[idx];
      displayOptions[targetKey] = entry.text;
      if (entry.isCorrect) {
        displayAnswer = targetKey;
      }
    });

    return {
      original: q,
      displayOptions,
      displayAnswer,
    };
  });
}

const OPTION_ACCENTS: Record<OptionKey, string> = {
  A: 'bg-sky-600 text-white',
  B: 'bg-emerald-600 text-white',
  C: 'bg-amber-600 text-white',
  D: 'bg-indigo-600 text-white',
  E: 'bg-rose-600 text-white',
};

export function QuizTab({ onScoreSaved, onViewLeaderboard }: QuizTabProps) {
  const [phase, setPhase] = useState<'setup' | 'playing' | 'summary'>('setup');

  // Setup state
  const [nama, setNama] = useState('');
  const [nim, setNim] = useState('');
  const [shuffleQuestions, setShuffleQuestions] = useState(true);
  const [shuffleOptions, setShuffleOptions] = useState(true);
  const [formError, setFormError] = useState('');
  const [muted, setMuted] = useState(false);

  // Active quiz state
  const [questions, setQuestions] = useState<PreparedQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(QUESTION_DURATION);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswerRecord[]>([]);
  const [currentAnswer, setCurrentAnswer] = useState<QuizAnswerRecord | null>(null);

  // Save state
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const [saveSource, setSaveSource] = useState<'sheets' | 'local'>('local');
  const [saveErrorMsg, setSaveErrorMsg] = useState('');

  // Review filter
  const [reviewFilter, setReviewFilter] = useState<'all' | 'correct' | 'wrong'>('all');

  const timerRef = useRef<number | null>(null);
  const hasSubmittedRef = useRef(false);

  const currentQuestion = questions[currentIndex];
  const currentRank = useMemo(() => getRankByScore(score), [score]);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const recordAnswer = useCallback(
    (selectedKey: OptionKey | null, isTimeout: boolean, remainingSeconds: number) => {
      if (!currentQuestion) return;
      clearTimer();

      const isCorrect = !isTimeout && selectedKey === currentQuestion.displayAnswer;
      let nextStreak = 0;
      let basePoints = 0;
      let speedBonus = 0;
      let streakBonus = 0;

      if (isCorrect) {
        nextStreak = streak + 1;
        basePoints = BASE_POINTS;
        speedBonus = Math.round(remainingSeconds * 20);
        streakBonus = nextStreak > 1 ? Math.min(600, (nextStreak - 1) * 150) : 0;
        soundEngine.playCorrect();
      } else {
        nextStreak = 0;
        soundEngine.playWrong();
      }

      const gained = basePoints + speedBonus + streakBonus;

      const record: QuizAnswerRecord = {
        questionId: currentQuestion.original.id,
        slideRef: currentQuestion.original.slideRef,
        topic: currentQuestion.original.topic,
        question: currentQuestion.original.question,
        options: currentQuestion.displayOptions,
        correctKey: currentQuestion.displayAnswer,
        selectedKey,
        isCorrect,
        isTimeout,
        timeRemaining: remainingSeconds,
        basePoints,
        speedBonus,
        streakBonus,
        totalPoints: gained,
        explanation: currentQuestion.original.explanation,
      };

      setScore((prev) => prev + gained);
      setStreak(nextStreak);
      setMaxStreak((prev) => Math.max(prev, nextStreak));
      setCurrentAnswer(record);
      setAnswers((prev) => [...prev, record]);
    },
    [clearTimer, currentQuestion, streak]
  );

  // 25-second countdown timer per question
  useEffect(() => {
    if (phase !== 'playing' || currentAnswer !== null || !currentQuestion) {
      clearTimer();
      return;
    }

    timerRef.current = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearTimer();
          recordAnswer(null, true, 0);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return clearTimer;
  }, [phase, currentAnswer, currentQuestion, clearTimer, recordAnswer]);

  const handleStartQuiz = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanNama = nama.trim();
    const cleanNim = nim.trim();

    if (cleanNama.length < 2) {
      setFormError('Masukkan Nama atau Username minimal 2 karakter.');
      return;
    }
    if (cleanNim.length < 3) {
      setFormError('Masukkan NIM mahasiswa yang valid.');
      return;
    }

    setFormError('');
    soundEngine.playStep();
    const prepared = prepareQuestions(shuffleQuestions, shuffleOptions);
    setQuestions(prepared);
    setCurrentIndex(0);
    setTimeLeft(QUESTION_DURATION);
    setScore(0);
    setStreak(0);
    setMaxStreak(0);
    setAnswers([]);
    setCurrentAnswer(null);
    setSaveStatus('idle');
    setSaveErrorMsg('');
    setReviewFilter('all');
    hasSubmittedRef.current = false;
    setPhase('playing');
  };

  const persistScore = useCallback(
    async (finalAnswers: QuizAnswerRecord[], finalScore: number, finalMaxStreak: number) => {
      setSaveStatus('saving');
      setSaveErrorMsg('');

      const totalSoal = finalAnswers.length;
      const benar = finalAnswers.filter((a) => a.isCorrect).length;
      const akurasi = totalSoal > 0 ? Math.round((benar / totalSoal) * 100) : 0;
      const totalElapsed = finalAnswers.reduce(
        (acc, item) => acc + (QUESTION_DURATION - item.timeRemaining),
        0
      );
      const waktuRataDetik =
        totalSoal > 0 ? Math.round((totalElapsed / totalSoal) * 10) / 10 : QUESTION_DURATION;
      const rank = getRankByScore(finalScore);

      try {
        const res = await submitQuizScore({
          nama: nama.trim(),
          nim: nim.trim(),
          skor: finalScore,
          benar,
          totalSoal,
          akurasi,
          maxStreak: finalMaxStreak,
          pangkat: rank.name,
          waktuRataDetik,
        });
        setSaveSource(res.source);
        setSaveStatus('saved');
        onScoreSaved();
      } catch (err) {
        setSaveStatus('error');
        setSaveErrorMsg(
          err instanceof Error ? err.message : 'Gagal mengirim skor ke Google Sheets.'
        );
      }
    },
    [nama, nim, onScoreSaved]
  );

  const handleNextQuestion = () => {
    soundEngine.playStep();
    if (currentIndex + 1 >= questions.length) {
      setPhase('summary');
      soundEngine.playComplete();
      if (!hasSubmittedRef.current) {
        hasSubmittedRef.current = true;
        void persistScore(answers, score, maxStreak);
      }
      return;
    }
    setCurrentIndex((prev) => prev + 1);
    setCurrentAnswer(null);
    setTimeLeft(QUESTION_DURATION);
  };

  const handleRestartToSetup = () => {
    clearTimer();
    setPhase('setup');
    setCurrentAnswer(null);
  };

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    soundEngine.muted = next;
  };

  // ======================== PHASE 1: SETUP ========================
  if (phase === 'setup') {
    return (
      <div className="space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Registration & Quiz Config */}
          <form
            onSubmit={handleStartQuiz}
            className="lg:col-span-7 voxel-card p-6 sm:p-8 flex flex-col justify-between gap-6"
          >
            <div className="space-y-5">
              <div>
                <p className="text-xs font-semibold text-sky-700">
                  Evaluasi K3 Keperawatan · Slide 1–40
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1 tracking-tight">
                  Quiz 50 Soal — Mode Quizizz Roblox Nurse
                </h2>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  Lengkapi identitas mahasiswa untuk pencatatan leaderboard. Setiap soal memiliki
                  batas waktu <strong className="text-slate-900">25 detik</strong> dengan poin
                  dasar, bonus kecepatan, dan bonus streak beruntun.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1.5">
                  <span className="text-xs font-bold text-slate-700">Nama Lengkap / Username</span>
                  <input
                    type="text"
                    value={nama}
                    onChange={(e) => setNama(e.target.value)}
                    placeholder="Contoh: Nanda Putri"
                    maxLength={60}
                    required
                    className="w-full px-3.5 py-2.5 rounded-xl border-2 border-slate-300 bg-white text-sm font-medium text-slate-900 focus:outline-none focus:border-sky-600"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-bold text-slate-700">NIM Mahasiswa</span>
                  <input
                    type="text"
                    value={nim}
                    onChange={(e) => setNim(e.target.value)}
                    placeholder="Contoh: 211FK03045"
                    maxLength={30}
                    required
                    className="w-full px-3.5 py-2.5 rounded-xl border-2 border-slate-300 bg-white text-sm font-mono-data font-medium text-slate-900 focus:outline-none focus:border-sky-600"
                  />
                </label>
              </div>

              {/* Quiz Options */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
                <div className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                  <Shuffle className="w-3.5 h-3.5 text-sky-700" />
                  Pengaturan Pengacakan Soal
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="flex items-center gap-2.5 cursor-pointer text-sm text-slate-800 font-medium">
                    <input
                      type="checkbox"
                      checked={shuffleQuestions}
                      onChange={(e) => setShuffleQuestions(e.target.checked)}
                      className="w-4 h-4 accent-sky-600 rounded"
                    />
                    <span>Acak urutan 50 soal</span>
                  </label>
                  <label className="flex items-center gap-2.5 cursor-pointer text-sm text-slate-800 font-medium">
                    <input
                      type="checkbox"
                      checked={shuffleOptions}
                      onChange={(e) => setShuffleOptions(e.target.checked)}
                      className="w-4 h-4 accent-sky-600 rounded"
                    />
                    <span>Acak posisi pilihan A–E</span>
                  </label>
                </div>
              </div>

              {formError && (
                <p className="text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
                  {formError}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-200">
              <div className="text-xs text-slate-500 font-mono-data">
                50 Soal · 25 dtk/soal · Skor Maks +2.100/soal
              </div>
              <button
                type="submit"
                className="voxel-btn inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm border-2 border-sky-800 shadow-[0_4px_0_#075985] whitespace-nowrap"
              >
                <Play className="w-4 h-4 fill-current" />
                Mulai Quiz 50 Soal
              </button>
            </div>
          </form>

          {/* Right: 4 Avatar Ranks Progression */}
          <div className="lg:col-span-5 voxel-card p-6 sm:p-7 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-sky-700">Sistem Peringkat Avatar</p>
                  <h3 className="font-display text-xl font-bold text-slate-900">
                    4 Pangkat Roblox Nurse K3
                  </h3>
                </div>
                <div className="flex items-center -space-x-2">
                  <img
                    src={APP_IMAGES.cadetNurse}
                    alt="Avatar Cadet Nurse"
                    referrerPolicy="no-referrer"
                    className="w-11 h-11 rounded-lg border-2 border-white object-cover shadow-sm"
                  />
                  <img
                    src={APP_IMAGES.safetyWarden}
                    alt="Avatar Chief K3 Warden"
                    referrerPolicy="no-referrer"
                    className="w-11 h-11 rounded-lg border-2 border-white object-cover shadow-sm"
                  />
                </div>
              </div>

              <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
                {AVATAR_RANKS.map((rank) => (
                  <div key={rank.name} className="py-3 flex items-start justify-between gap-3">
                    <div>
                      <div className="font-display font-bold text-sm text-slate-900">
                        Lv.{rank.level} · {rank.name}
                      </div>
                      <p className="text-xs text-slate-600 mt-0.5 leading-snug">
                        {rank.description}
                      </p>
                    </div>
                    <div className="font-mono-data text-xs font-bold text-slate-700 whitespace-nowrap shrink-0">
                      {rank.maxScore
                        ? `${rank.minScore.toLocaleString('id-ID')}–${rank.maxScore.toLocaleString('id-ID')}`
                        : `≥ ${rank.minScore.toLocaleString('id-ID')}`}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="text-xs text-slate-600 leading-relaxed">
              <strong className="text-slate-900">Rumus Poin:</strong> Jawaban benar mendapat{' '}
              <span className="font-mono-data font-semibold">1.000</span> poin dasar +{' '}
              <span className="font-mono-data font-semibold">20 × sisa detik</span> bonus kecepatan
              + hingga <span className="font-mono-data font-semibold">600</span> bonus streak.
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ======================== PHASE 2: ACTIVE QUIZ ========================
  if (phase === 'playing' && currentQuestion) {
    const progressPct = ((currentIndex + 1) / questions.length) * 100;
    const timerPct = (timeLeft / QUESTION_DURATION) * 100;
    const isUrgent = timeLeft <= 7 && !currentAnswer;

    return (
      <div className="max-w-4xl mx-auto space-y-5">
        {/* Top Quiz HUD */}
        <div className="voxel-card p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700">
              <span className="font-mono-data font-bold text-slate-900">
                Soal {currentIndex + 1} / {questions.length}
              </span>
              <span aria-hidden="true">·</span>
              <span>{nama}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-data text-slate-500">{nim}</span>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm font-mono-data">
              <span className="font-bold text-sky-700">
                Skor: {score.toLocaleString('id-ID')}
              </span>
              <span className="text-slate-300" aria-hidden="true">|</span>
              <span className="inline-flex items-center gap-1 font-bold text-amber-700">
                <Flame className="w-4 h-4" />
                Streak {streak}
              </span>
              <span className="text-slate-300" aria-hidden="true">|</span>
              <span className="font-semibold text-slate-700">{currentRank.name}</span>
              <button
                type="button"
                onClick={toggleMute}
                aria-label={muted ? 'Aktifkan suara' : 'Bisukan suara'}
                className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700"
              >
                {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={handleRestartToSetup}
                className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-sans font-semibold text-slate-700"
              >
                Keluar
              </button>
            </div>
          </div>

          {/* Question Progress + 25s Countdown Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
            <div className="sm:col-span-7 space-y-1">
              <div className="flex justify-between text-[11px] font-semibold text-slate-500">
                <span>Progres Kuis</span>
                <span className="font-mono-data">{Math.round(progressPct)}%</span>
              </div>
              <div className="h-2.5 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-sky-600 transition-transform duration-200 origin-left"
                  style={{ transform: `scaleX(${progressPct / 100})` }}
                />
              </div>
            </div>

            <div className="sm:col-span-5 space-y-1">
              <div className="flex justify-between text-[11px] font-bold">
                <span
                  className={`inline-flex items-center gap-1 ${
                    isUrgent ? 'text-rose-700' : 'text-slate-700'
                  }`}
                >
                  <Clock className="w-3.5 h-3.5" />
                  {isUrgent ? 'Waktu Hampir Habis' : 'Sisa Waktu'}
                </span>
                <span
                  className={`font-mono-data ${isUrgent ? 'text-rose-700' : 'text-slate-900'}`}
                >
                  {timeLeft} detik
                </span>
              </div>
              <div className="h-2.5 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-transform duration-300 origin-left ${
                    isUrgent ? 'bg-rose-600' : timeLeft <= 13 ? 'bg-amber-500' : 'bg-emerald-600'
                  }`}
                  style={{ transform: `scaleX(${timerPct / 100})` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Question & Options Card */}
        <div className="voxel-card p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500">
            <span className="text-sky-700">{currentQuestion.original.topic}</span>
            <span aria-hidden="true">·</span>
            <span>{currentQuestion.original.slideRef}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-data">ID Soal #{currentQuestion.original.id}</span>
          </div>

          <h3 className="font-display text-lg sm:text-2xl font-bold text-slate-900 leading-snug">
            {currentQuestion.original.question}
          </h3>

          {/* 5 Blocky Answer Options A–E */}
          <div className="space-y-3">
            {OPTION_KEYS.map((key) => {
              const optionText = currentQuestion.displayOptions[key];
              const isCorrectOption = key === currentQuestion.displayAnswer;
              const isSelected = currentAnswer?.selectedKey === key;

              let buttonClass =
                'bg-white hover:bg-sky-50 border-slate-300 hover:border-sky-500 shadow-[0_3px_0_#CBD5E1] text-slate-900';

              if (currentAnswer) {
                if (isCorrectOption) {
                  buttonClass =
                    'bg-emerald-50 border-emerald-600 shadow-[0_3px_0_#059669] text-emerald-950';
                } else if (isSelected && !isCorrectOption) {
                  buttonClass =
                    'bg-rose-50 border-rose-600 shadow-[0_3px_0_#DC2626] text-rose-950';
                } else {
                  buttonClass = 'bg-slate-50 border-slate-200 text-slate-400 shadow-none';
                }
              }

              return (
                <button
                  key={key}
                  type="button"
                  disabled={currentAnswer !== null}
                  onClick={() => recordAnswer(key, false, timeLeft)}
                  className={`voxel-btn w-full text-left p-4 rounded-xl border-2 flex items-start gap-3.5 transition-colors ${buttonClass}`}
                >
                  <span
                    className={`font-mono-data w-8 h-8 rounded-lg text-sm font-bold flex items-center justify-center shrink-0 mt-0.5 ${
                      currentAnswer
                        ? isCorrectOption
                          ? 'bg-emerald-600 text-white'
                          : isSelected
                            ? 'bg-rose-600 text-white'
                            : 'bg-slate-300 text-slate-600'
                        : OPTION_ACCENTS[key]
                    }`}
                  >
                    {key}
                  </span>
                  <span className="text-sm sm:text-[15px] font-medium leading-relaxed flex-1">
                    {optionText}
                  </span>
                  {currentAnswer && isCorrectOption && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-1" />
                  )}
                  {currentAnswer && isSelected && !isCorrectOption && (
                    <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-1" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Immediate Feedback & Pembahasan */}
          {currentAnswer && (
            <div
              className={`rounded-xl border-2 p-5 space-y-4 ${
                currentAnswer.isCorrect
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                  : 'bg-rose-50 border-rose-300 text-rose-950'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  {currentAnswer.isCorrect ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-700" />
                  ) : (
                    <XCircle className="w-5 h-5 text-rose-700" />
                  )}
                  <span className="font-display font-bold text-base">
                    {currentAnswer.isCorrect
                      ? 'Jawaban Benar'
                      : currentAnswer.isTimeout
                        ? `Waktu Habis — Kunci Jawaban: ${currentAnswer.correctKey}`
                        : `Kurang Tepat — Kunci Jawaban: ${currentAnswer.correctKey}`}
                  </span>
                </div>

                {currentAnswer.isCorrect && (
                  <div className="font-mono-data text-xs font-bold text-emerald-800">
                    +{currentAnswer.basePoints} Dasar · +{currentAnswer.speedBonus} Kecepatan
                    {currentAnswer.streakBonus > 0
                      ? ` · +${currentAnswer.streakBonus} Streak`
                      : ''}
                  </div>
                )}
              </div>

              <div className="text-sm leading-relaxed">
                <strong>Pembahasan ({currentAnswer.slideRef}): </strong>
                {currentAnswer.explanation}
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleNextQuestion}
                  className="voxel-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm border-2 border-slate-950 shadow-[0_3px_0_#020617]"
                >
                  {currentIndex + 1 >= questions.length
                    ? 'Selesai & Simpan Skor'
                    : `Lanjut ke Soal ${currentIndex + 2}`}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ======================== PHASE 3: FINAL SUMMARY & REVIEW ========================
  const correctCount = answers.filter((a) => a.isCorrect).length;
  const wrongCount = answers.length - correctCount;
  const accuracy = answers.length > 0 ? Math.round((correctCount / answers.length) * 100) : 0;
  const totalBase = answers.reduce((acc, a) => acc + a.basePoints, 0);
  const totalSpeed = answers.reduce((acc, a) => acc + a.speedBonus, 0);
  const totalStreakPts = answers.reduce((acc, a) => acc + a.streakBonus, 0);
  const avgTime =
    answers.length > 0
      ? Math.round(
          (answers.reduce((acc, a) => acc + (QUESTION_DURATION - a.timeRemaining), 0) /
            answers.length) *
            10
        ) / 10
      : 0;
  const finalRank = getRankByScore(score);

  const filteredAnswers = answers.filter((item) => {
    if (reviewFilter === 'correct') return item.isCorrect;
    if (reviewFilter === 'wrong') return !item.isCorrect;
    return true;
  });

  return (
    <div className="space-y-8">
      {/* Final Result Hero Card */}
      <div className="voxel-card overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-4 bg-slate-900 text-white p-6 sm:p-8 flex flex-col items-center justify-center text-center gap-4">
            <img
              src={finalRank.image ?? APP_IMAGES.cadetNurse}
              alt={`Avatar ${finalRank.name}`}
              referrerPolicy="no-referrer"
              className="w-32 h-32 rounded-2xl border-4 border-sky-400 object-cover"
            />
            <div>
              <div className="text-xs font-semibold text-sky-300">
                Pangkat Avatar Diperoleh · Level {finalRank.level}
              </div>
              <h2 className="font-display text-2xl font-extrabold text-white mt-1">
                {finalRank.name}
              </h2>
              <p className="text-xs text-slate-300 mt-1">{finalRank.titleId}</p>
            </div>
          </div>

          <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-xs text-slate-500 font-semibold">
                    {nama} · NIM {nim}
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                    Rekap Hasil Quiz 50 Soal
                  </h3>
                </div>
                <div className="text-right">
                  <div className="text-xs text-slate-500">Total Skor Akhir</div>
                  <div className="font-mono-data text-3xl font-extrabold text-sky-700">
                    {score.toLocaleString('id-ID')}
                  </div>
                </div>
              </div>

              {/* 4-column summary metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-t border-b border-slate-200">
                <div>
                  <div className="text-xs text-slate-500">Jawaban Benar</div>
                  <div className="font-mono-data text-xl font-bold text-emerald-700 mt-0.5">
                    {correctCount} / {answers.length}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Akurasi</div>
                  <div className="font-mono-data text-xl font-bold text-slate-900 mt-0.5">
                    {accuracy}%
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Streak Tertinggi</div>
                  <div className="font-mono-data text-xl font-bold text-amber-700 mt-0.5">
                    {maxStreak}×
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Rata-rata Waktu</div>
                  <div className="font-mono-data text-xl font-bold text-slate-900 mt-0.5">
                    {avgTime} dtk
                  </div>
                </div>
              </div>

              <div className="text-xs sm:text-sm text-slate-600 font-mono-data">
                Rincian Poin: Dasar {totalBase.toLocaleString('id-ID')} · Bonus Kecepatan{' '}
                {totalSpeed.toLocaleString('id-ID')} · Bonus Streak{' '}
                {totalStreakPts.toLocaleString('id-ID')}
              </div>

              {/* Save Status Banner */}
              <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
                <div className="flex items-center gap-2 text-slate-700">
                  <Save className="w-4 h-4 text-sky-700 shrink-0" />
                  {saveStatus === 'saving' && <span>Menyimpan skor ke leaderboard...</span>}
                  {saveStatus === 'saved' && (
                    <span className="text-emerald-800 font-semibold">
                      Skor tersimpan ke{' '}
                      {saveSource === 'sheets'
                        ? 'Google Sheets Leaderboard Bersama.'
                        : 'Leaderboard Lokal (otomatis tersimpan ke Google Sheets saat di-deploy via Apps Script).'}
                    </span>
                  )}
                  {saveStatus === 'error' && (
                    <span className="text-rose-700 font-semibold">{saveErrorMsg}</span>
                  )}
                </div>

                {saveStatus === 'error' && (
                  <button
                    type="button"
                    onClick={() => void persistScore(answers, score, maxStreak)}
                    className="px-3 py-1.5 rounded-lg bg-sky-600 text-white font-bold text-xs"
                  >
                    Coba Simpan Ulang
                  </button>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onViewLeaderboard}
                className="voxel-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm border-2 border-sky-800 shadow-[0_3px_0_#075985]"
              >
                <Trophy className="w-4 h-4" />
                Lihat Leaderboard
              </button>
              <button
                type="button"
                onClick={handleRestartToSetup}
                className="voxel-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-900 font-bold text-sm border-2 border-slate-300 shadow-[0_3px_0_#CBD5E1]"
              >
                <RotateCcw className="w-4 h-4" />
                Ulangi Quiz
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Review All 50 Answers */}
      <section className="voxel-card p-6 sm:p-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div className="flex items-center gap-2.5">
            <Award className="w-5 h-5 text-sky-700" />
            <h3 className="font-display text-xl font-bold text-slate-900">
              Rekap Review & Pembahasan Jawaban
            </h3>
          </div>

          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg self-start">
            <button
              type="button"
              onClick={() => setReviewFilter('all')}
              className={`px-3 py-1.5 rounded-md text-xs font-bold transition-colors ${
                reviewFilter === 'all' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Semua ({answers.length})
            </button>
            <button
              type="button"
              onClick={() => setReviewFilter('correct')}
              className={`px-3 py-1.5 rounded-md text-xs font-bold transition-colors ${
                reviewFilter === 'correct' ? 'bg-white text-emerald-700 shadow-sm' : 'text-slate-600'
              }`}
            >
              Benar ({correctCount})
            </button>
            <button
              type="button"
              onClick={() => setReviewFilter('wrong')}
              className={`px-3 py-1.5 rounded-md text-xs font-bold transition-colors ${
                reviewFilter === 'wrong' ? 'bg-white text-rose-700 shadow-sm' : 'text-slate-600'
              }`}
            >
              Salah ({wrongCount})
            </button>
          </div>
        </div>

        <div className="divide-y divide-slate-200">
          {filteredAnswers.map((rec, idx) => (
            <div key={`${rec.questionId}-${idx}`} className="py-5 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2 font-semibold text-slate-500">
                  <span className="font-mono-data text-slate-900">Soal #{rec.questionId}</span>
                  <span aria-hidden="true">·</span>
                  <span>{rec.topic}</span>
                  <span aria-hidden="true">·</span>
                  <span>{rec.slideRef}</span>
                </div>
                <span
                  className={`font-bold ${
                    rec.isCorrect ? 'text-emerald-700' : 'text-rose-700'
                  }`}
                >
                  {rec.isCorrect
                    ? `Benar (+${rec.totalPoints} poin)`
                    : rec.isTimeout
                      ? 'Waktu Habis (0 poin)'
                      : 'Salah (0 poin)'}
                </span>
              </div>

              <p className="font-semibold text-slate-900 text-sm sm:text-base leading-snug">
                {rec.question}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
                <div className="text-slate-700">
                  <strong>Jawabanmu: </strong>
                  {rec.selectedKey ? (
                    <span className={rec.isCorrect ? 'text-emerald-700 font-semibold' : 'text-rose-700 font-semibold'}>
                      {rec.selectedKey}. {rec.options[rec.selectedKey]}
                    </span>
                  ) : (
                    <span className="text-rose-700 font-semibold">Tidak dijawab (Timeout)</span>
                  )}
                </div>
                <div className="text-slate-700">
                  <strong>Kunci Benar: </strong>
                  <span className="text-emerald-800 font-semibold">
                    {rec.correctKey}. {rec.options[rec.correctKey]}
                  </span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 bg-slate-50 border border-slate-200 rounded-lg p-3 leading-relaxed">
                <strong className="text-slate-900">Pembahasan: </strong>
                {rec.explanation}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
