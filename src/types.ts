export type AppTab = 'modul' | 'quiz' | 'leaderboard';

export type OptionKey = 'A' | 'B' | 'C' | 'D' | 'E';

export type AvatarRankName =
  | 'Cadet Nurse'
  | 'Ward Safety Ranger'
  | 'Infection Control Hero'
  | 'Chief K3 Warden';

export interface AvatarRankInfo {
  name: AvatarRankName;
  minScore: number;
  maxScore: number | null;
  level: number;
  titleId: string;
  description: string;
  accentHex: string;
  image?: string;
}

export interface ModuleKeyPoint {
  label: string;
  detail: string;
}

export interface CaseStudy {
  id: string;
  wardName: string;
  transmissionType: string;
  primaryHazards: string[];
  nurseActions: string[];
  ppeSpec: string;
}

export interface K3ModuleSection {
  id: number;
  code: string;
  title: string;
  slideRange: string;
  regulationOrRef: string;
  summary: string;
  formula?: {
    expression: string;
    caption: string;
  };
  keyPoints: ModuleKeyPoint[];
  clinicalTip: string;
  caseStudies?: CaseStudy[];
}

export interface ObbyChoice {
  id: string;
  label: string;
  isSafe: boolean;
  feedback: string;
  points: number;
}

export interface ObbyStage {
  stage: number;
  zoneName: string;
  hazardCategory: string;
  slideRef: string;
  scenario: string;
  choices: ObbyChoice[];
}

export interface QuizQuestion {
  id: number;
  slideRef: string;
  topic: string;
  question: string;
  options: Record<OptionKey, string>;
  answer: OptionKey;
  explanation: string;
}

export interface QuizAnswerRecord {
  questionId: number;
  slideRef: string;
  topic: string;
  question: string;
  options: Record<OptionKey, string>;
  correctKey: OptionKey;
  selectedKey: OptionKey | null;
  isCorrect: boolean;
  isTimeout: boolean;
  timeRemaining: number;
  basePoints: number;
  speedBonus: number;
  streakBonus: number;
  totalPoints: number;
  explanation: string;
}

export interface LeaderboardEntry {
  id?: string;
  timestamp: string;
  nama: string;
  nim: string;
  skor: number;
  benar: number;
  totalSoal: number;
  akurasi: number;
  maxStreak: number;
  pangkat: AvatarRankName;
  waktuRataDetik: number;
}

export interface SubmitScorePayload {
  nama: string;
  nim: string;
  skor: number;
  benar: number;
  totalSoal: number;
  akurasi: number;
  maxStreak: number;
  pangkat: AvatarRankName;
  waktuRataDetik: number;
}

declare global {
  interface Window {
    google?: {
      script?: {
        run?: {
          withSuccessHandler: <T>(cb: (res: T) => void) => {
            withFailureHandler: (errCb: (err: Error) => void) => {
              simpanSkor: (payload: SubmitScorePayload) => void;
              getLeaderboard: () => void;
            };
          };
        };
      };
    };
  }
}
