import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckSquare,
  ChevronLeft,
  ChevronRight,
  Layers,
  Shield,
} from 'lucide-react';
import { APP_IMAGES, K3_MODULES } from '../data/k3Modules';
import { MiniObbySimulator } from './MiniObbySimulator';

interface ModulObbyTabProps {
  onStartQuiz: () => void;
  onJumpToSimulator: () => void;
}

const HIERARCHY_LEVELS = [
  { rank: '1', name: 'Eliminasi', effectiveness: 'Paling Efektif', width: 'w-full', bg: 'bg-emerald-600 text-white' },
  { rank: '2', name: 'Substitusi', effectiveness: 'Sangat Efektif', width: 'w-[90%]', bg: 'bg-sky-600 text-white' },
  { rank: '3', name: 'Rekayasa Teknik (Engineering)', effectiveness: 'Efektif Fisik', width: 'w-[80%]', bg: 'bg-indigo-600 text-white' },
  { rank: '4', name: 'Pengendalian Administratif', effectiveness: 'Prosedural', width: 'w-[70%]', bg: 'bg-amber-600 text-white' },
  { rank: '5', name: 'Alat Pelindung Diri (APD)', effectiveness: 'Lapisan Terakhir', width: 'w-[60%]', bg: 'bg-rose-600 text-white' },
];

export function ModulObbyTab({ onStartQuiz, onJumpToSimulator }: ModulObbyTabProps) {
  const [activeModuleId, setActiveModuleId] = useState<number>(1);
  const [activeCaseId, setActiveCaseId] = useState<string>('hiv');
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [wardImgFailed, setWardImgFailed] = useState(false);

  // Interactive Risk = Hazard + Exposure sandbox slider inside Module 1
  const [hazardLevel, setHazardLevel] = useState<number>(4);
  const [exposureLevel, setExposureLevel] = useState<number>(3);

  const activeModule = K3_MODULES.find((m) => m.id === activeModuleId) ?? K3_MODULES[0];
  const activeCase =
    activeModule.caseStudies?.find((c) => c.id === activeCaseId) ??
    activeModule.caseStudies?.[0];

  const computedRisk = hazardLevel + exposureLevel;
  const riskBand =
    computedRisk >= 8
      ? { label: 'Risiko Sangat Tinggi (Extreme)', color: 'text-rose-700 bg-rose-50 border-rose-300' }
      : computedRisk >= 6
        ? { label: 'Risiko Tinggi (High)', color: 'text-amber-800 bg-amber-50 border-amber-300' }
        : computedRisk >= 4
          ? { label: 'Risiko Sedang (Medium)', color: 'text-sky-800 bg-sky-50 border-sky-300' }
          : { label: 'Risiko Rendah (Low)', color: 'text-emerald-800 bg-emerald-50 border-emerald-300' };

  return (
    <div className="space-y-10">
      {/* Hero Split Banner */}
      <section className="voxel-card overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-slate-600">
                <span className="font-semibold text-sky-700">Institut Kesehatan Rajawali · Bandung</span>
                <span aria-hidden="true">·</span>
                <span>dr. Juwita Ninda Suherman, M.Kes</span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-slate-900 leading-[1.12] tracking-tight text-balance">
                Risiko dan Hazard dalam Asuhan Keperawatan
              </h1>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                Pelajari 8 bagian inti K3 Keperawatan dari Slide 1–40, latih refleks klinis pada{' '}
                <strong className="text-slate-900">Mini Obby Simulator</strong>, lalu uji penguasaanmu
                di <strong className="text-slate-900">Quiz 50 Soal</strong> bergaya Quizizz dengan
                leaderboard bersama Google Sheets.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onStartQuiz}
                className="voxel-btn inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm border-2 border-sky-800 shadow-[0_4px_0_#075985] whitespace-nowrap"
              >
                Mulai Quiz 50 Soal
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onJumpToSimulator}
                className="voxel-btn inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-slate-50 text-slate-900 font-bold text-sm border-2 border-slate-300 shadow-[0_4px_0_#CBD5E1] whitespace-nowrap"
              >
                Mainkan Mini Obby Simulator
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[240px] lg:min-h-full bg-slate-900 border-t-2 lg:border-t-0 lg:border-l-2 border-slate-200">
            {!heroImgFailed ? (
              <img
                src={APP_IMAGES.heroObby}
                alt="Diorama Roblox Nurse K3 menampilkan karakter perawat melintasi rintangan keselamatan rumah sakit"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-sky-900 to-slate-900 text-white">
                <Shield className="w-12 h-12 text-sky-300 mb-3" />
                <p className="font-display font-bold text-lg">Arena Obby K3 Keperawatan</p>
                <p className="text-xs text-slate-300 mt-1">8 Bagian Materi · 50 Soal · Google Sheets</p>
              </div>
            )}
          </div>
        </div>

        {/* Full-Width Key Course Overview Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border-t-2 border-slate-200 bg-slate-50 divide-y lg:divide-y-0 divide-x divide-slate-200">
          <div className="px-5 py-3.5">
            <div className="text-xs text-slate-500">Cakupan Materi</div>
            <div className="font-mono-data text-base font-bold text-slate-900 mt-0.5">8 Bagian · Slide 1–40</div>
          </div>
          <div className="px-5 py-3.5">
            <div className="text-xs text-slate-500">Bank Soal Kuis</div>
            <div className="font-mono-data text-base font-bold text-slate-900 mt-0.5">50 Soal Pilihan A–E</div>
          </div>
          <div className="px-5 py-3.5">
            <div className="text-xs text-slate-500">Timer & Poin</div>
            <div className="font-mono-data text-base font-bold text-slate-900 mt-0.5">25 Detik + Streak</div>
          </div>
          <div className="px-5 py-3.5">
            <div className="text-xs text-slate-500">Studi Kasus Isolasi</div>
            <div className="font-mono-data text-base font-bold text-slate-900 mt-0.5">HIV · Covid · TB · NAPZA</div>
          </div>
        </div>
      </section>

      {/* 8-Section Interactive Obby Module Explorer */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-sky-700">Kurikulum Terstruktur · Slide 1–40</p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Ringkasan Materi 8 Bagian Modul Obby
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={activeModuleId <= 1}
              onClick={() => setActiveModuleId((prev) => Math.max(1, prev - 1))}
              className="voxel-btn px-3 py-2 rounded-lg bg-white border-2 border-slate-300 shadow-[0_2px_0_#CBD5E1] text-xs font-bold text-slate-700 disabled:opacity-40 inline-flex items-center gap-1"
            >
              <ChevronLeft className="w-4 h-4" />
              Sebelumnya
            </button>
            <button
              type="button"
              disabled={activeModuleId >= K3_MODULES.length}
              onClick={() => setActiveModuleId((prev) => Math.min(K3_MODULES.length, prev + 1))}
              className="voxel-btn px-3 py-2 rounded-lg bg-white border-2 border-slate-300 shadow-[0_2px_0_#CBD5E1] text-xs font-bold text-slate-700 disabled:opacity-40 inline-flex items-center gap-1"
            >
              Berikutnya
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 8-Block Selector Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
          {K3_MODULES.map((mod) => {
            const isSelected = mod.id === activeModuleId;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => setActiveModuleId(mod.id)}
                className={`voxel-btn p-3 rounded-xl border-2 text-left transition-colors ${
                  isSelected
                    ? 'bg-sky-600 border-sky-800 shadow-[0_3px_0_#075985] text-white'
                    : 'bg-white hover:bg-slate-50 border-slate-300 shadow-[0_3px_0_#CBD5E1] text-slate-800'
                }`}
              >
                <div
                  className={`font-mono-data text-xs font-bold ${
                    isSelected ? 'text-sky-100' : 'text-sky-700'
                  }`}
                >
                  0{mod.id} · {mod.slideRange}
                </div>
                <div className="text-xs font-bold mt-1 line-clamp-2 leading-snug">{mod.title}</div>
              </button>
            );
          })}
        </div>

        {/* Active Module Content Card */}
        <div className="voxel-card p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500">
            <span className="text-sky-700 font-mono-data">{activeModule.code}</span>
            <span aria-hidden="true">·</span>
            <span>{activeModule.slideRange}</span>
            <span aria-hidden="true">·</span>
            <span>{activeModule.regulationOrRef}</span>
          </div>

          <div className="space-y-3">
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              {activeModule.title}
            </h3>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-4xl">
              {activeModule.summary}
            </p>
          </div>

          {/* Formula Block when present */}
          {activeModule.formula && (
            <div className="bg-slate-900 text-white rounded-xl p-5 border-2 border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-xs text-sky-300 font-semibold">Rumus / Kerangka Kunci</div>
                <div className="font-mono-data text-lg sm:text-xl font-bold text-white mt-1">
                  {activeModule.formula.expression}
                </div>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 sm:max-w-md leading-relaxed">
                {activeModule.formula.caption}
              </p>
            </div>
          )}

          {/* Special Interactive Model for Section 1: Risk = Hazard + Exposure */}
          {activeModule.id === 1 && (
            <div className="bg-slate-50 border-2 border-slate-200 rounded-xl p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-display font-bold text-base text-slate-900">
                  Kalkulator Interaktif: Pengaruh Hazard & Exposure terhadap Risk
                </h4>
                <span className={`px-3 py-1 rounded-lg border text-xs font-bold ${riskBand.color}`}>
                  Skor {computedRisk}/10 · {riskBand.label}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <label className="space-y-2 block">
                  <div className="flex justify-between text-xs font-semibold text-slate-700">
                    <span>Tingkat Hazard (Potensi Bahaya)</span>
                    <span className="font-mono-data text-sky-700">{hazardLevel} / 5</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={5}
                    value={hazardLevel}
                    onChange={(e) => setHazardLevel(Number(e.target.value))}
                    className="w-full accent-sky-600 cursor-pointer"
                  />
                </label>
                <label className="space-y-2 block">
                  <div className="flex justify-between text-xs font-semibold text-slate-700">
                    <span>Tingkat Exposure (Kontak/Pajanan)</span>
                    <span className="font-mono-data text-sky-700">{exposureLevel} / 5</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={5}
                    value={exposureLevel}
                    onChange={(e) => setExposureLevel(Number(e.target.value))}
                    className="w-full accent-sky-600 cursor-pointer"
                  />
                </label>
              </div>
              <p className="text-xs text-slate-600">
                Geser Exposure ke <strong>0</strong> (misal menggunakan safety box tertutup atau ruang
                tekanan negatif) untuk melihat penurunan risiko meski Hazard pasien tetap tinggi.
              </p>
            </div>
          )}

          {/* Special Visual Hierarchy Diagram for Section 5: Permenaker 05/MEN/1996 */}
          {activeModule.id === 5 && (
            <div className="bg-slate-50 border-2 border-slate-200 rounded-xl p-5 space-y-3">
              <div className="flex items-center gap-2 text-sm font-display font-bold text-slate-900">
                <Layers className="w-4 h-4 text-sky-700" />
                Piramida Terbalik Hierarki Pengendalian (Permenaker No. 05/MEN/1996)
              </div>
              <div className="flex flex-col items-center gap-2 pt-1">
                {HIERARCHY_LEVELS.map((lvl) => (
                  <div
                    key={lvl.rank}
                    className={`${lvl.width} ${lvl.bg} px-4 py-2.5 rounded-lg flex items-center justify-between text-xs sm:text-sm font-bold`}
                  >
                    <span>
                      {lvl.rank}. {lvl.name}
                    </span>
                    <span className="font-mono-data text-xs opacity-90">{lvl.effectiveness}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Key Points Grid (clean hairline separation, no nested card-in-card borders) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5 pt-2 border-t border-slate-200">
            {activeModule.keyPoints.map((kp) => (
              <div key={kp.label} className="space-y-1.5">
                <h4 className="font-display font-bold text-base text-slate-900">{kp.label}</h4>
                <p className="text-sm text-slate-600 leading-relaxed">{kp.detail}</p>
              </div>
            ))}
          </div>

          {/* Clinical Tip */}
          <div className="bg-sky-50 border border-sky-200 rounded-xl p-4 flex items-start gap-3">
            <BookOpen className="w-5 h-5 text-sky-700 shrink-0 mt-0.5" />
            <div className="text-sm text-slate-800 leading-relaxed">
              <strong className="font-semibold text-sky-900">Catatan Klinis Penting: </strong>
              {activeModule.clinicalTip}
            </div>
          </div>

          {/* Section 8: 4 Isolation Room Case Studies */}
          {activeModule.caseStudies && activeCase && (
            <div className="pt-6 border-t-2 border-slate-200 space-y-5">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-sky-700">
                    Studi Kasus Klinis · Slide 35–40
                  </p>
                  <h4 className="font-display text-xl font-bold text-slate-900">
                    Protokol K3 Ruang Isolasi & Rehabilitasi
                  </h4>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 p-1 rounded-xl">
                  {activeModule.caseStudies.map((cs) => (
                    <button
                      key={cs.id}
                      type="button"
                      onClick={() => setActiveCaseId(cs.id)}
                      className={`px-3 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap ${
                        activeCase.id === cs.id
                          ? 'bg-sky-600 text-white'
                          : 'text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {cs.wardName.replace('Ruang ', '')}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                <div className="lg:col-span-5 rounded-xl overflow-hidden border-2 border-slate-200 bg-slate-900 min-h-[220px]">
                  {!wardImgFailed ? (
                    <img
                      src={APP_IMAGES.isolationWard}
                      alt="Ilustrasi voxel ruang isolasi tekanan negatif lengkap dengan rak APD dan safety box"
                      referrerPolicy="no-referrer"
                      onError={() => setWardImgFailed(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center p-6 text-slate-200 text-sm font-semibold">
                      Denah Ruang Isolasi Tekanan Negatif (-15 Pa)
                    </div>
                  )}
                </div>

                <div className="lg:col-span-7 space-y-4">
                  <div>
                    <div className="text-xs font-semibold text-slate-500">
                      Jalur Transmisi / Fokus Bahaya: {activeCase.transmissionType}
                    </div>
                    <h5 className="font-display text-xl font-bold text-slate-900 mt-0.5">
                      {activeCase.wardName}
                    </h5>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <div className="text-xs font-bold text-rose-700">Hazard Utama</div>
                      <ul className="space-y-2 text-sm text-slate-700">
                        {activeCase.primaryHazards.map((item) => (
                          <li key={item} className="leading-snug flex items-start gap-2">
                            <span className="font-mono-data text-rose-600 font-bold">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-2">
                      <div className="text-xs font-bold text-emerald-700">Tindakan Aman Perawat</div>
                      <ul className="space-y-2 text-sm text-slate-700">
                        {activeCase.nurseActions.map((item) => (
                          <li key={item} className="leading-snug flex items-start gap-2">
                            <CheckSquare className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 text-xs sm:text-sm text-slate-700">
                    <strong className="text-slate-900">Standar APD & Perlengkapan: </strong>
                    {activeCase.ppeSpec}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Embedded Mini Obby Simulator */}
      <MiniObbySimulator />
    </div>
  );
}
