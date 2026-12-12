import { useCallback, useEffect, useState } from 'react';
import { RefreshCw, Search, Trophy, Play } from 'lucide-react';
import type { AvatarRankName, LeaderboardEntry } from '../types';
import { fetchLeaderboard } from '../utils/gasBridge';

interface LeaderboardPanelProps {
  refreshSignal: number;
  onStartQuiz: () => void;
}

const RANK_FILTER_OPTIONS: ('Semua' | AvatarRankName)[] = [
  'Semua',
  'Chief K3 Warden',
  'Infection Control Hero',
  'Ward Safety Ranger',
  'Cadet Nurse',
];

export function LeaderboardPanel({ refreshSignal, onStartQuiz }: LeaderboardPanelProps) {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [source, setSource] = useState<'sheets' | 'local'>('local');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [rankFilter, setRankFilter] = useState<'Semua' | AvatarRankName>('Semua');

  const loadData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetchLeaderboard();
      setEntries(res.entries);
      setSource(res.source);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Gagal memuat data leaderboard dari Google Sheets.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadData();
  }, [loadData, refreshSignal]);

  const filtered = entries.filter((row) => {
    const matchesRank = rankFilter === 'Semua' || row.pangkat === rankFilter;
    const q = query.trim().toLowerCase();
    const matchesSearch =
      !q ||
      row.nama.toLowerCase().includes(q) ||
      row.nim.toLowerCase().includes(q);
    return matchesRank && matchesSearch;
  });

  const topThree = entries.slice(0, 3);

  return (
    <div className="space-y-6">
      <div className="voxel-card p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-sky-700">
              {source === 'sheets'
                ? 'Terhubung ke Google Sheets Bersama'
                : 'Mode Pratinjau Lokal · Otomatis Sinkron Google Sheets di Apps Script'}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
              Leaderboard Mahasiswa Keperawatan
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => void loadData()}
              disabled={loading}
              className="voxel-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white hover:bg-slate-50 border-2 border-slate-300 shadow-[0_2px_0_#CBD5E1] text-xs font-bold text-slate-800 whitespace-nowrap"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              Muat Ulang
            </button>
            <button
              type="button"
              onClick={onStartQuiz}
              className="voxel-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-700 border-2 border-sky-800 shadow-[0_2px_0_#075985] text-xs font-bold text-white whitespace-nowrap"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              Ikuti Quiz
            </button>
          </div>
        </div>

        {/* Top 3 Podium Blocks */}
        {topThree.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            {topThree.map((entry, idx) => (
              <div
                key={`${entry.nim}-${entry.timestamp}-${idx}`}
                className={`p-4 rounded-xl border-2 ${
                  idx === 0
                    ? 'bg-amber-50 border-amber-400'
                    : idx === 1
                      ? 'bg-slate-50 border-slate-300'
                      : 'bg-sky-50 border-sky-300'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-bold text-slate-600">
                  <span className="font-mono-data">Peringkat #{idx + 1}</span>
                  <span>{entry.pangkat}</span>
                </div>
                <div className="font-display text-lg font-extrabold text-slate-900 mt-1 truncate">
                  {entry.nama}
                </div>
                <div className="text-xs font-mono-data text-slate-500">NIM {entry.nim}</div>
                <div className="mt-3 pt-2 border-t border-slate-200/80 flex items-center justify-between font-mono-data text-sm">
                  <span className="font-extrabold text-sky-800">
                    {entry.skor.toLocaleString('id-ID')} pts
                  </span>
                  <span className="text-xs text-slate-600">
                    {entry.benar}/{entry.totalSoal} ({entry.akurasi}%)
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Search & Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-2 border-t border-slate-200">
          <div className="relative flex-1 max-w-sm">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari Nama atau NIM mahasiswa..."
              className="w-full pl-9 pr-3 py-2 rounded-lg border-2 border-slate-200 text-sm focus:outline-none focus:border-sky-600"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1 bg-slate-100 p-1 rounded-lg">
            {RANK_FILTER_OPTIONS.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setRankFilter(opt)}
                className={`px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                  rankFilter === opt
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        {/* Table / States */}
        {error ? (
          <div className="p-5 rounded-xl bg-rose-50 border border-rose-200 text-sm text-rose-800">
            {error}
          </div>
        ) : loading ? (
          <div className="py-12 text-center text-sm text-slate-500">
            Memuat peringkat dari leaderboard...
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-12 text-center space-y-3">
            <Trophy className="w-10 h-10 text-slate-300 mx-auto" />
            <div className="font-display font-bold text-slate-800">
              {entries.length === 0
                ? 'Belum ada skor tercatat di leaderboard'
                : 'Tidak ada data yang cocok dengan filter pencarian'}
            </div>
            <p className="text-sm text-slate-500 max-w-md mx-auto">
              Selesaikan Quiz 50 Soal untuk menjadi mahasiswa pertama yang tercatat di papan
              peringkat Roblox Nurse K3.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto border border-slate-200 rounded-xl">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-600">
                  <th className="py-3 px-4 w-16">#</th>
                  <th className="py-3 px-4">Nama Mahasiswa</th>
                  <th className="py-3 px-4">NIM</th>
                  <th className="py-3 px-4">Pangkat Avatar</th>
                  <th className="py-3 px-4 text-right">Skor</th>
                  <th className="py-3 px-4 text-right">Benar</th>
                  <th className="py-3 px-4 text-right">Streak</th>
                  <th className="py-3 px-4 text-right">Waktu</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filtered.map((row, idx) => (
                  <tr
                    key={`${row.nim}-${row.timestamp}-${idx}`}
                    className="hover:bg-slate-50 transition-colors"
                  >
                    <td className="py-3 px-4 font-mono-data font-bold text-slate-500">
                      {idx + 1}
                    </td>
                    <td className="py-3 px-4 font-semibold text-slate-900">
                      <div>{row.nama}</div>
                      <div className="text-[11px] font-normal text-slate-400">{row.timestamp}</div>
                    </td>
                    <td className="py-3 px-4 font-mono-data text-slate-700">{row.nim}</td>
                    <td className="py-3 px-4 font-semibold text-sky-800">{row.pangkat}</td>
                    <td className="py-3 px-4 font-mono-data font-bold text-slate-900 text-right">
                      {row.skor.toLocaleString('id-ID')}
                    </td>
                    <td className="py-3 px-4 font-mono-data text-slate-700 text-right">
                      {row.benar}/{row.totalSoal} ({row.akurasi}%)
                    </td>
                    <td className="py-3 px-4 font-mono-data text-amber-700 font-semibold text-right">
                      {row.maxStreak}×
                    </td>
                    <td className="py-3 px-4 font-mono-data text-slate-600 text-right">
                      {row.waktuRataDetik} dtk
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
