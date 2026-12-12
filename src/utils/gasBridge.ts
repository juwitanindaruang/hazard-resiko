import type { LeaderboardEntry, SubmitScorePayload } from '../types';

const LOCAL_STORAGE_KEY = 'roblox_nurse_k3_leaderboard_v1';

export function isGasEnvironment(): boolean {
  return typeof window !== 'undefined' && Boolean(window.google?.script?.run);
}

function readLocalLeaderboard(): LeaderboardEntry[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeLocalLeaderboard(entries: LeaderboardEntry[]) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(entries.slice(0, 100)));
  } catch {
    // Ignore quota errors in restricted iframe sandboxes
  }
}

function sortLeaderboard(entries: LeaderboardEntry[]): LeaderboardEntry[] {
  return [...entries].sort((a, b) => {
    if (b.skor !== a.skor) return b.skor - a.skor;
    if (b.akurasi !== a.akurasi) return b.akurasi - a.akurasi;
    return a.waktuRataDetik - b.waktuRataDetik;
  });
}

export async function fetchLeaderboard(): Promise<{
  entries: LeaderboardEntry[];
  source: 'sheets' | 'local';
}> {
  if (isGasEnvironment() && window.google?.script?.run) {
    return new Promise((resolve, reject) => {
      window.google!.script!.run!
        .withSuccessHandler<LeaderboardEntry[]>((rows) => {
          resolve({
            entries: sortLeaderboard(Array.isArray(rows) ? rows : []),
            source: 'sheets',
          });
        })
        .withFailureHandler((err) => {
          reject(err);
        })
        .getLeaderboard();
    });
  }

  return {
    entries: sortLeaderboard(readLocalLeaderboard()),
    source: 'local',
  };
}

export async function submitQuizScore(payload: SubmitScorePayload): Promise<{
  saved: boolean;
  source: 'sheets' | 'local';
  entry: LeaderboardEntry;
}> {
  const nowStr = new Date().toLocaleString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  const entry: LeaderboardEntry = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    timestamp: nowStr,
    ...payload,
  };

  if (isGasEnvironment() && window.google?.script?.run) {
    return new Promise((resolve, reject) => {
      window.google!.script!.run!
        .withSuccessHandler<{ ok: boolean; entry?: LeaderboardEntry }>((res) => {
          resolve({
            saved: Boolean(res?.ok ?? true),
            source: 'sheets',
            entry: res?.entry ?? entry,
          });
        })
        .withFailureHandler((err) => {
          reject(err);
        })
        .simpanSkor(payload);
    });
  }

  const current = readLocalLeaderboard();
  const updated = sortLeaderboard([entry, ...current]);
  writeLocalLeaderboard(updated);
  return {
    saved: true,
    source: 'local',
    entry,
  };
}
