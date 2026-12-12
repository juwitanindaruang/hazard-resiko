import { K3_MODULES, OBBY_STAGES } from '../data/k3Modules';
import { QUIZ_QUESTIONS } from '../data/quizQuestions';

export function generateCodeGs(spreadsheetId = 'ISI_ID_SPREADSHEET_GOOGLE_ANDA'): string {
  const cleanId = (spreadsheetId.trim() || 'ISI_ID_SPREADSHEET_GOOGLE_ANDA').replace(/"/g, '');

  return `/**
 * Roblox Nurse K3 — Risiko dan Hazard dalam Asuhan Keperawatan
 * Institut Kesehatan Rajawali · Bandung
 * Pengampu: dr. Juwita Ninda Suherman, M.Kes
 *
 * Backend Google Apps Script Web App + Google Sheets Leaderboard Bersama
 */

const SPREADSHEET_ID = "${cleanId}";
const SHEET_NAME = "Leaderboard_K3";

const HEADERS = [
  "Timestamp",
  "Nama",
  "NIM",
  "Skor",
  "Benar",
  "Total_Soal",
  "Akurasi_Persen",
  "Max_Streak",
  "Pangkat_Avatar",
  "Waktu_Rata_Detik"
];

/**
 * Menampilkan halaman utama Web App dari file Index.html
 */
function doGet() {
  return HtmlService.createHtmlOutputFromFile("Index")
    .setTitle("Roblox Nurse K3 — Risiko & Hazard dalam Asuhan Keperawatan")
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
    .addMetaTag("viewport", "width=device-width, initial-scale=1");
}

/**
 * Mengambil atau membuat sheet leaderboard secara otomatis
 */
function getOrCreateSheet_() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(HEADERS);
    const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange.setFontWeight("bold");
    headerRange.setBackground("#0284C7");
    headerRange.setFontColor("#FFFFFF");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

/**
 * Mencegah injeksi formula spreadsheet pada input teks
 */
function sanitizeText_(val, maxLen) {
  const str = String(val || "").trim().slice(0, maxLen || 80);
  if (/^[=+\\-@]/.test(str)) {
    return "'" + str;
  }
  return str;
}

/**
 * Menentukan pangkat avatar sesuai total skor
 */
function tentukanPangkat_(skor) {
  if (skor >= 65000) return "Chief K3 Warden";
  if (skor >= 45000) return "Infection Control Hero";
  if (skor >= 25000) return "Ward Safety Ranger";
  return "Cadet Nurse";
}

/**
 * Menyimpan hasil kuis mahasiswa ke Google Sheets secara aman (LockService)
 */
function simpanSkor(payload) {
  if (!payload || typeof payload !== "object") {
    throw new Error("Data payload skor tidak valid.");
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(15000);

  try {
    const sheet = getOrCreateSheet_();
    const nama = sanitizeText_(payload.nama, 60);
    const nim = sanitizeText_(payload.nim, 30);

    if (!nama || !nim) {
      throw new Error("Nama dan NIM mahasiswa wajib diisi.");
    }

    const skor = Math.max(0, Math.round(Number(payload.skor) || 0));
    const totalSoal = Math.max(1, Math.min(50, Math.round(Number(payload.totalSoal) || 50)));
    const benar = Math.max(0, Math.min(totalSoal, Math.round(Number(payload.benar) || 0)));
    const akurasi = Math.round((benar / totalSoal) * 100);
    const maxStreak = Math.max(0, Math.min(totalSoal, Math.round(Number(payload.maxStreak) || 0)));
    const waktuRataDetik = Math.max(0, Math.min(25, Number(payload.waktuRataDetik) || 0));
    const pangkat = tentukanPangkat_(skor);
    const timestamp = Utilities.formatDate(new Date(), "Asia/Jakarta", "dd MMM yyyy HH:mm");

    sheet.appendRow([
      timestamp,
      nama,
      nim,
      skor,
      benar,
      totalSoal,
      akurasi,
      maxStreak,
      pangkat,
      waktuRataDetik
    ]);

    return {
      ok: true,
      entry: {
        timestamp: timestamp,
        nama: nama,
        nim: nim,
        skor: skor,
        benar: benar,
        totalSoal: totalSoal,
        akurasi: akurasi,
        maxStreak: maxStreak,
        pangkat: pangkat,
        waktuRataDetik: waktuRataDetik
      }
    };
  } finally {
    lock.releaseLock();
  }
}

/**
 * Membaca seluruh data leaderboard dan mengurutkan berdasarkan skor tertinggi
 */
function getLeaderboard() {
  const sheet = getOrCreateSheet_();
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) {
    return [];
  }

  const values = sheet.getRange(2, 1, lastRow - 1, HEADERS.length).getValues();
  const list = values
    .filter(function (row) {
      return row[1] && row[2];
    })
    .map(function (row) {
      const ts = row[0] instanceof Date
        ? Utilities.formatDate(row[0], "Asia/Jakarta", "dd MMM yyyy HH:mm")
        : String(row[0] || "");
      return {
        timestamp: ts,
        nama: String(row[1]),
        nim: String(row[2]),
        skor: Number(row[3]) || 0,
        benar: Number(row[4]) || 0,
        totalSoal: Number(row[5]) || 50,
        akurasi: Number(row[6]) || 0,
        maxStreak: Number(row[7]) || 0,
        pangkat: String(row[8] || "Cadet Nurse"),
        waktuRataDetik: Number(row[9]) || 0
      };
    });

  list.sort(function (a, b) {
    if (b.skor !== a.skor) return b.skor - a.skor;
    if (b.akurasi !== a.akurasi) return b.akurasi - a.akurasi;
    return a.waktuRataDetik - b.waktuRataDetik;
  });

  return list.slice(0, 100);
}
`;
}

function safeJsonForScript(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c').replace(/>/g, '\\u003e');
}

export function generateIndexHtml(): string {
  const modulesJson = safeJsonForScript(K3_MODULES);
  const obbyJson = safeJsonForScript(OBBY_STAGES);
  const questionsJson = safeJsonForScript(QUIZ_QUESTIONS);

  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Roblox Nurse K3 — Risiko dan Hazard dalam Asuhan Keperawatan</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600;700;800&family=JetBrains+Mono:wght@500;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style>
    :root {
      --bg: #f4f6fa;
      --surface: #ffffff;
      --border: #cbd5e1;
      --ink: #0f172a;
      --muted: #475569;
      --primary: #0284c7;
      --primary-dark: #075985;
      --safe: #059669;
      --safe-bg: #ecfdf5;
      --warn: #d97706;
      --danger: #dc2626;
      --danger-bg: #fef2f2;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: "Plus Jakarta Sans", system-ui, sans-serif;
      color: var(--ink);
      background-color: var(--bg);
      background-image:
        linear-gradient(to right, rgba(15, 23, 42, 0.04) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(15, 23, 42, 0.04) 1px, transparent 1px);
      background-size: 28px 28px;
    }
    h1, h2, h3, h4 { font-family: "Bricolage Grotesque", system-ui, sans-serif; margin: 0; }
    .mono { font-family: "JetBrains Mono", monospace; font-variant-numeric: tabular-nums; }
    .container { max-width: 1120px; margin: 0 auto; padding: 20px 16px 48px; }
    .topbar {
      position: sticky; top: 0; z-index: 30;
      background: rgba(255, 255, 255, 0.96);
      border-bottom: 2px solid #e2e8f0;
      backdrop-filter: blur(6px);
    }
    .topbar-inner {
      max-width: 1120px; margin: 0 auto; padding: 12px 16px;
      display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap;
    }
    .brand { font-family: "Bricolage Grotesque", sans-serif; font-weight: 800; font-size: 20px; color: var(--ink); }
    .tabs { display: flex; gap: 8px; flex-wrap: wrap; }
    .btn {
      font-family: inherit; font-weight: 700; font-size: 13px; cursor: pointer;
      padding: 9px 16px; border-radius: 10px; border: 2px solid var(--border);
      background: var(--surface); color: var(--ink);
      box-shadow: 0 3px 0 var(--border);
      transition: transform 120ms ease, background-color 150ms ease;
    }
    .btn:active:not(:disabled) { transform: translateY(2px); }
    .btn:disabled { opacity: 0.45; cursor: not-allowed; }
    .btn-primary {
      background: var(--primary); color: #fff; border-color: var(--primary-dark);
      box-shadow: 0 3px 0 var(--primary-dark);
    }
    .btn-primary:hover:not(:disabled) { background: #0369a1; }
    .btn-dark {
      background: #0f172a; color: #fff; border-color: #020617;
      box-shadow: 0 3px 0 #020617;
    }
    .card {
      background: var(--surface); border: 2px solid var(--border);
      border-radius: 14px; box-shadow: 0 4px 0 var(--border);
      padding: 22px; margin-bottom: 20px;
    }
    .meta { font-size: 12px; font-weight: 600; color: var(--muted); }
    .grid-8 { display: grid; grid-template-columns: repeat(auto-fit, minmax(125px, 1fr)); gap: 8px; margin: 14px 0; }
    .grid-2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 16px; }
    .mod-btn {
      text-align: left; padding: 10px; border-radius: 10px; border: 2px solid var(--border);
      background: #fff; box-shadow: 0 3px 0 var(--border); cursor: pointer;
    }
    .mod-btn.active {
      background: var(--primary); color: #fff; border-color: var(--primary-dark);
      box-shadow: 0 3px 0 var(--primary-dark);
    }
    .formula-box {
      background: #0f172a; color: #fff; border-radius: 12px; padding: 16px; margin: 14px 0;
    }
    .obby-track {
      display: grid; grid-template-columns: repeat(8, minmax(74px, 1fr)); gap: 8px;
      overflow-x: auto; padding: 12px; background: #e2e8f0; border-radius: 12px; margin: 14px 0;
    }
    .cp-tile {
      text-align: center; padding: 10px 6px; border-radius: 8px; border: 2px solid #94a3b8;
      background: #fff; font-size: 12px; font-weight: 700;
    }
    .cp-tile.active { background: var(--primary); color: #fff; border-color: var(--primary-dark); }
    .cp-tile.done { background: var(--safe); color: #fff; border-color: #065f46; }
    .choice-btn {
      width: 100%; text-align: left; display: flex; gap: 12px; align-items: flex-start;
      padding: 13px 14px; border-radius: 12px; border: 2px solid var(--border);
      background: #fff; box-shadow: 0 3px 0 var(--border); cursor: pointer; margin-bottom: 10px;
      font-size: 14px; font-weight: 500; color: var(--ink);
    }
    .choice-btn:hover:not(:disabled) { border-color: var(--primary); background: #f0f9ff; }
    .choice-btn.correct { background: var(--safe-bg); border-color: var(--safe); box-shadow: 0 3px 0 var(--safe); }
    .choice-btn.wrong { background: var(--danger-bg); border-color: var(--danger); box-shadow: 0 3px 0 var(--danger); }
    .choice-key {
      min-width: 30px; height: 30px; border-radius: 7px; background: #0f172a; color: #fff;
      display: inline-flex; align-items: center; justify-content: center; font-weight: 700; font-size: 13px;
    }
    .feedback { padding: 14px 16px; border-radius: 12px; border: 2px solid; margin-top: 12px; font-size: 14px; line-height: 1.55; }
    .feedback.ok { background: var(--safe-bg); border-color: #6ee7b7; color: #064e3b; }
    .feedback.err { background: var(--danger-bg); border-color: #fca5a5; color: #7f1d1d; }
    .input {
      width: 100%; padding: 10px 12px; border-radius: 10px; border: 2px solid var(--border);
      font-size: 14px; font-family: inherit;
    }
    .bar-bg { height: 10px; background: #e2e8f0; border-radius: 99px; overflow: hidden; }
    .bar-fill { height: 100%; background: var(--primary); transition: width 250ms linear; }
    table { width: 100%; border-collapse: collapse; font-size: 13px; }
    th, td { padding: 10px 12px; border-bottom: 1px solid #e2e8f0; text-align: left; }
    th { background: #f8fafc; font-weight: 700; color: var(--muted); }
    .hidden { display: none !important; }
    .footer { text-align: center; font-size: 12px; color: var(--muted); margin-top: 32px; padding-top: 16px; border-top: 1px solid #e2e8f0; }
  </style>
</head>
<body>
  <header class="topbar">
    <div class="topbar-inner">
      <div class="brand">Roblox Nurse K3</div>
      <div class="tabs">
        <button class="btn btn-primary" id="tabBtnModul" onclick="switchTab('modul')">Modul Obby</button>
        <button class="btn" id="tabBtnQuiz" onclick="switchTab('quiz')">Quiz 50 Soal</button>
        <button class="btn" id="tabBtnLead" onclick="switchTab('leaderboard')">Leaderboard</button>
      </div>
    </div>
  </header>

  <main class="container">
    <!-- TAB 1: MODUL OBBY + MINI OBBY SIMULATOR -->
    <section id="viewModul">
      <div class="card">
        <div class="meta" style="color:#0369a1;">Institut Kesehatan Rajawali · Bandung · dr. Juwita Ninda Suherman, M.Kes</div>
        <h1 style="font-size:30px; margin-top:6px;">Risiko dan Hazard dalam Asuhan Keperawatan</h1>
        <p style="color:#475569; line-height:1.6; margin:10px 0 16px;">
          Media pembelajaran interaktif K3 Keperawatan (Slide 1–40): 8 bagian ringkasan materi, studi kasus ruang isolasi (HIV/AIDS, Covid-19, TB Paru, Rehabilitasi Narkoba), Mini Obby Simulator, dan Quiz 50 Soal terhubung Google Sheets.
        </p>
        <div style="display:flex; gap:10px; flex-wrap:wrap;">
          <button class="btn btn-primary" onclick="switchTab('quiz')">Mulai Quiz 50 Soal</button>
          <button class="btn" onclick="document.getElementById('obbySection').scrollIntoView({behavior:'smooth'})">Mainkan Mini Obby Simulator</button>
        </div>
      </div>

      <div class="card">
        <div class="meta">Ringkasan Materi · 8 Bagian (Slide 1–40)</div>
        <h2 style="font-size:22px; margin-top:4px;">Eksplorasi Modul Obby K3</h2>
        <div id="moduleSelector" class="grid-8"></div>
        <div id="moduleContent" style="margin-top:16px;"></div>
      </div>

      <div class="card" id="obbySection">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
          <div>
            <div class="meta" style="color:#0369a1;">Simulasi Tindakan Aman Perawat</div>
            <h2 style="font-size:22px; margin-top:2px;">Mini Obby Simulator (8 Zona Bahaya)</h2>
          </div>
          <div class="mono" id="obbyHud" style="font-size:13px; font-weight:700;">Nyawa K3: 3/3 · Skor: 0</div>
        </div>
        <div id="obbyTrack" class="obby-track"></div>
        <div id="obbyBody"></div>
      </div>
    </section>

    <!-- TAB 2: QUIZ 50 SOAL -->
    <section id="viewQuiz" class="hidden">
      <div id="quizSetup" class="card">
        <div class="meta" style="color:#0369a1;">Quizizz Mode · 50 Soal A–E · Timer 25 Detik/Soal</div>
        <h2 style="font-size:26px; margin-top:4px;">Mulai Quiz 50 Soal Roblox Nurse K3</h2>
        <p style="color:#475569; font-size:14px; margin:8px 0 16px;">
          Poin = 1.000 Dasar + (20 × Sisa Detik) Bonus Kecepatan + Bonus Streak hingga +600/soal. Pangkat Avatar: Cadet Nurse, Ward Safety Ranger, Infection Control Hero, Chief K3 Warden.
        </p>
        <div class="grid-2">
          <div>
            <label class="meta" style="display:block; margin-bottom:6px;">Nama Lengkap / Username</label>
            <input id="inputNama" class="input" type="text" placeholder="Contoh: Nanda Putri" maxlength="60" />
          </div>
          <div>
            <label class="meta" style="display:block; margin-bottom:6px;">NIM Mahasiswa</label>
            <input id="inputNim" class="input" type="text" placeholder="Contoh: 211FK03045" maxlength="30" />
          </div>
        </div>
        <div style="display:flex; gap:18px; flex-wrap:wrap; margin:16px 0; font-size:14px; font-weight:600;">
          <label><input type="checkbox" id="chkShuffleQ" checked /> Acak Urutan 50 Soal</label>
          <label><input type="checkbox" id="chkShuffleOpt" checked /> Acak Pilihan A–E</label>
        </div>
        <div id="setupErr" style="color:#dc2626; font-size:13px; font-weight:600; margin-bottom:10px;"></div>
        <button class="btn btn-primary" onclick="startQuiz()">Mulai Quiz Sekarang</button>
      </div>

      <div id="quizActive" class="hidden">
        <div class="card">
          <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:10px; font-size:13px; font-weight:700;">
            <span id="qMetaPlayer" class="mono">Soal 1/50</span>
            <span id="qMetaScore" class="mono" style="color:#0369a1;">Skor: 0 · Streak: 0 · Cadet Nurse</span>
          </div>
          <div style="margin-top:10px;">
            <div style="display:flex; justify-content:space-between; font-size:12px; font-weight:700; margin-bottom:4px;">
              <span id="qTimerLabel">Sisa Waktu</span>
              <span id="qTimerNum" class="mono">25 detik</span>
            </div>
            <div class="bar-bg"><div id="qTimerBar" class="bar-fill" style="width:100%;"></div></div>
          </div>
        </div>

        <div class="card">
          <div id="qSlideInfo" class="meta" style="color:#0369a1; margin-bottom:8px;"></div>
          <h3 id="qText" style="font-size:20px; line-height:1.4; margin-bottom:18px;"></h3>
          <div id="qOptions"></div>
          <div id="qFeedback" class="hidden"></div>
        </div>
      </div>

      <div id="quizSummary" class="hidden">
        <div class="card" id="summaryHeader"></div>
        <div class="card">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px;">
            <h3 style="font-size:20px;">Rekap Review & Pembahasan 50 Soal</h3>
            <div style="display:flex; gap:6px;">
              <button class="btn" onclick="renderReview('all')">Semua</button>
              <button class="btn" onclick="renderReview('correct')">Benar</button>
              <button class="btn" onclick="renderReview('wrong')">Salah</button>
            </div>
          </div>
          <div id="reviewList"></div>
        </div>
      </div>
    </section>

    <!-- TAB 3: LEADERBOARD -->
    <section id="viewLeaderboard" class="hidden">
      <div class="card">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:16px;">
          <div>
            <div class="meta" style="color:#0369a1;">Leaderboard Bersama · Google Sheets</div>
            <h2 style="font-size:24px; margin-top:2px;">Peringkat Mahasiswa Keperawatan</h2>
          </div>
          <button class="btn btn-primary" onclick="loadLeaderboard()">Muat Ulang</button>
        </div>
        <div id="leaderboardBody" style="overflow-x:auto;">Memuat leaderboard...</div>
      </div>
    </section>

    <footer class="footer">
      Risiko dan Hazard dalam Asuhan Keperawatan · Institut Kesehatan Rajawali · Bandung · dr. Juwita Ninda Suherman, M.Kes
    </footer>
  </main>

  <script>
    const K3_MODULES = ${modulesJson};
    const OBBY_STAGES = ${obbyJson};
    const QUIZ_BANK = ${questionsJson};
    const OPTION_KEYS = ["A", "B", "C", "D", "E"];
    const QUESTION_TIME = 25;

    function esc(str) {
      return String(str == null ? "" : str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }

    function getRank(skor) {
      if (skor >= 65000) return "Chief K3 Warden";
      if (skor >= 45000) return "Infection Control Hero";
      if (skor >= 25000) return "Ward Safety Ranger";
      return "Cadet Nurse";
    }

    function shuffle(arr) {
      const a = arr.slice();
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
      }
      return a;
    }

    function switchTab(tab) {
      document.getElementById("viewModul").classList.toggle("hidden", tab !== "modul");
      document.getElementById("viewQuiz").classList.toggle("hidden", tab !== "quiz");
      document.getElementById("viewLeaderboard").classList.toggle("hidden", tab !== "leaderboard");
      document.getElementById("tabBtnModul").classList.toggle("btn-primary", tab === "modul");
      document.getElementById("tabBtnQuiz").classList.toggle("btn-primary", tab === "quiz");
      document.getElementById("tabBtnLead").classList.toggle("btn-primary", tab === "leaderboard");
      if (tab === "leaderboard") loadLeaderboard();
    }

    // ===== TAB 1: MODUL OBBY =====
    let activeModId = 1;
    function renderModules() {
      const sel = document.getElementById("moduleSelector");
      sel.innerHTML = K3_MODULES.map(function (m) {
        return '<button class="mod-btn ' + (m.id === activeModId ? 'active' : '') + '" onclick="selectModule(' + m.id + ')">' +
          '<div class="mono" style="font-size:11px;font-weight:700;">0' + m.id + ' · ' + esc(m.slideRange) + '</div>' +
          '<div style="font-size:12px;font-weight:700;margin-top:4px;">' + esc(m.title) + '</div>' +
        '</button>';
      }).join("");

      const mod = K3_MODULES.find(function (m) { return m.id === activeModId; }) || K3_MODULES[0];
      let html = '<div class="meta">' + esc(mod.code) + ' · ' + esc(mod.slideRange) + ' · ' + esc(mod.regulationOrRef) + '</div>' +
        '<h3 style="font-size:24px;margin:6px 0 8px;">' + esc(mod.title) + '</h3>' +
        '<p style="color:#334155;line-height:1.6;">' + esc(mod.summary) + '</p>';

      if (mod.formula) {
        html += '<div class="formula-box"><div class="mono" style="font-size:18px;font-weight:700;">' + esc(mod.formula.expression) + '</div>' +
          '<div style="font-size:13px;color:#cbd5e1;margin-top:6px;">' + esc(mod.formula.caption) + '</div></div>';
      }

      html += '<div class="grid-2" style="margin-top:14px;">' + mod.keyPoints.map(function (kp) {
        return '<div style="padding:12px;border:1px solid #e2e8f0;border-radius:10px;background:#f8fafc;">' +
          '<strong style="display:block;margin-bottom:4px;">' + esc(kp.label) + '</strong>' +
          '<span style="font-size:13px;color:#475569;line-height:1.5;">' + esc(kp.detail) + '</span></div>';
      }).join("") + '</div>';

      html += '<div style="margin-top:14px;padding:12px 14px;border-radius:10px;background:#f0f9ff;border:1px solid #bae6fd;font-size:13px;">' +
        '<strong>Catatan Klinis: </strong>' + esc(mod.clinicalTip) + '</div>';

      if (mod.caseStudies && mod.caseStudies.length) {
        html += '<h4 style="font-size:18px;margin:20px 0 10px;">Studi Kasus Ruang Isolasi & Rehabilitasi</h4><div class="grid-2">' +
          mod.caseStudies.map(function (cs) {
            return '<div style="padding:14px;border:2px solid #cbd5e1;border-radius:12px;">' +
              '<div class="meta" style="color:#0369a1;">' + esc(cs.transmissionType) + '</div>' +
              '<strong style="font-size:16px;display:block;margin:4px 0 8px;">' + esc(cs.wardName) + '</strong>' +
              '<div style="font-size:12px;font-weight:700;color:#b91c1c;">Hazard Utama:</div><ul style="margin:4px 0 8px 18px;font-size:13px;padding:0;">' +
              cs.primaryHazards.map(function (h) { return '<li>' + esc(h) + '</li>'; }).join("") + '</ul>' +
              '<div style="font-size:12px;font-weight:700;color:#047857;">Tindakan Aman Perawat:</div><ul style="margin:4px 0 8px 18px;font-size:13px;padding:0;">' +
              cs.nurseActions.map(function (a) { return '<li>' + esc(a) + '</li>'; }).join("") + '</ul>' +
              '<div style="font-size:12px;background:#f8fafc;padding:8px;border-radius:8px;"><strong>APD: </strong>' + esc(cs.ppeSpec) + '</div>' +
            '</div>';
          }).join("") + '</div>';
      }

      document.getElementById("moduleContent").innerHTML = html;
    }
    function selectModule(id) { activeModId = id; renderModules(); }

    // ===== MINI OBBY SIMULATOR =====
    let obbyIdx = 0, obbyHp = 3, obbyScore = 0, obbyDone = [], obbyPicked = null, obbyEnd = false;
    function renderObby() {
      document.getElementById("obbyHud").textContent = "Nyawa K3: " + obbyHp + "/3 · Skor Obby: " + obbyScore;
      document.getElementById("obbyTrack").innerHTML = OBBY_STAGES.map(function (s, idx) {
        const cls = obbyDone.indexOf(s.stage) >= 0 ? "done" : (!obbyEnd && idx === obbyIdx ? "active" : "");
        return '<div class="cp-tile ' + cls + '"><div class="mono">CP ' + s.stage + '</div><div style="font-size:11px;margin-top:2px;">' +
          (obbyDone.indexOf(s.stage) >= 0 ? "Aman" : (!obbyEnd && idx === obbyIdx ? "Perawat" : "Zona")) + '</div></div>';
      }).join("");

      const body = document.getElementById("obbyBody");
      if (obbyEnd) {
        body.innerHTML = '<div style="text-align:center;padding:18px;">' +
          '<h3>' + (obbyHp > 0 ? "Obby Selesai — Semua Zona Aman Dilewati" : "Simulasi Berakhir — Nyawa K3 Habis") + '</h3>' +
          '<p>Checkpoint aman: <strong>' + obbyDone.length + '/' + OBBY_STAGES.length + '</strong> · Skor: <strong>' + obbyScore + '</strong></p>' +
          '<button class="btn btn-primary" onclick="resetObby()">Ulangi Mini Obby</button></div>';
        return;
      }

      const st = OBBY_STAGES[obbyIdx];
      let html = '<div class="meta">Checkpoint ' + st.stage + ' · ' + esc(st.hazardCategory) + ' · ' + esc(st.slideRef) + '</div>' +
        '<h3 style="font-size:19px;margin:4px 0 8px;">' + esc(st.zoneName) + '</h3>' +
        '<p style="background:#f8fafc;border:1px solid #e2e8f0;padding:12px;border-radius:10px;font-size:14px;">' + esc(st.scenario) + '</p>';

      html += st.choices.map(function (c, i) {
        let cls = "";
        if (obbyPicked) {
          if (c.isSafe) cls = "correct";
          else if (obbyPicked.id === c.id) cls = "wrong";
        }
        return '<button class="choice-btn ' + cls + '" ' + (obbyPicked ? "disabled" : "") + ' onclick="pickObby(\\'' + c.id + '\\')">' +
          '<span class="choice-key">' + String.fromCharCode(65 + i) + '</span><span>' + esc(c.label) + '</span></button>';
      }).join("");

      if (obbyPicked) {
        html += '<div class="feedback ' + (obbyPicked.isSafe ? "ok" : "err") + '">' +
          '<strong>' + (obbyPicked.isSafe ? "Tindakan Aman (+" + obbyPicked.points + " poin)" : "Tindakan Berisiko (-1 Nyawa K3)") + '</strong><br/>' +
          esc(obbyPicked.feedback) +
          '<div style="margin-top:10px;display:flex;gap:8px;">' +
          (!obbyPicked.isSafe && obbyHp > 0 ? '<button class="btn" onclick="retryObbyStage()">Coba Ulang CP</button>' : '') +
          '<button class="btn btn-dark" onclick="nextObbyStage()">' + (obbyHp <= 0 || obbyIdx >= OBBY_STAGES.length - 1 ? "Lihat Hasil" : "Lanjut Checkpoint") + '</button>' +
          '</div></div>';
      }
      body.innerHTML = html;
    }
    function pickObby(cid) {
      if (obbyPicked) return;
      const st = OBBY_STAGES[obbyIdx];
      const choice = st.choices.find(function (c) { return c.id === cid; });
      if (!choice) return;
      obbyPicked = choice;
      if (choice.isSafe) {
        obbyScore += choice.points;
        if (obbyDone.indexOf(st.stage) < 0) obbyDone.push(st.stage);
      } else {
        obbyHp = Math.max(0, obbyHp - 1);
      }
      renderObby();
    }
    function retryObbyStage() { obbyPicked = null; renderObby(); }
    function nextObbyStage() {
      if (obbyHp <= 0 || obbyIdx >= OBBY_STAGES.length - 1) { obbyEnd = true; }
      else { obbyIdx++; obbyPicked = null; }
      renderObby();
    }
    function resetObby() { obbyIdx = 0; obbyHp = 3; obbyScore = 0; obbyDone = []; obbyPicked = null; obbyEnd = false; renderObby(); }

    // ===== TAB 2: QUIZ 50 SOAL =====
    let quizList = [], qIdx = 0, qScore = 0, qStreak = 0, qMaxStreak = 0, qTimeLeft = QUESTION_TIME, qTimer = null, qAnswers = [], qAnswered = false;
    let playerNama = "", playerNim = "";

    function startQuiz() {
      playerNama = document.getElementById("inputNama").value.trim();
      playerNim = document.getElementById("inputNim").value.trim();
      if (playerNama.length < 2 || playerNim.length < 3) {
        document.getElementById("setupErr").textContent = "Nama minimal 2 karakter dan NIM minimal 3 karakter wajib diisi.";
        return;
      }
      document.getElementById("setupErr").textContent = "";
      const shufQ = document.getElementById("chkShuffleQ").checked;
      const shufO = document.getElementById("chkShuffleOpt").checked;

      const base = shufQ ? shuffle(QUIZ_BANK) : QUIZ_BANK.slice();
      quizList = base.map(function (q) {
        if (!shufO) return { orig: q, opts: q.options, ans: q.answer };
        const items = shuffle(OPTION_KEYS.map(function (k) { return { text: q.options[k], ok: k === q.answer }; }));
        const opts = {};
        let ans = "A";
        items.forEach(function (it, idx) {
          const k = OPTION_KEYS[idx];
          opts[k] = it.text;
          if (it.ok) ans = k;
        });
        return { orig: q, opts: opts, ans: ans };
      });

      qIdx = 0; qScore = 0; qStreak = 0; qMaxStreak = 0; qAnswers = []; qAnswered = false;
      document.getElementById("quizSetup").classList.add("hidden");
      document.getElementById("quizSummary").classList.add("hidden");
      document.getElementById("quizActive").classList.remove("hidden");
      showQuestion();
    }

    function showQuestion() {
      clearInterval(qTimer);
      qAnswered = false;
      qTimeLeft = QUESTION_TIME;
      const item = quizList[qIdx];

      document.getElementById("qMetaPlayer").textContent = "Soal " + (qIdx + 1) + "/" + quizList.length + " · " + playerNama + " (" + playerNim + ")";
      document.getElementById("qMetaScore").textContent = "Skor: " + qScore.toLocaleString("id-ID") + " · Streak: " + qStreak + " · " + getRank(qScore);
      document.getElementById("qSlideInfo").textContent = item.orig.topic + " · " + item.orig.slideRef + " · Soal #" + item.orig.id;
      document.getElementById("qText").textContent = item.orig.question;
      document.getElementById("qFeedback").classList.add("hidden");
      document.getElementById("qOptions").innerHTML = OPTION_KEYS.map(function (k) {
        return '<button class="choice-btn" id="optBtn_' + k + '" onclick="submitAnswer(\\'' + k + '\\', false)">' +
          '<span class="choice-key">' + k + '</span><span>' + esc(item.opts[k]) + '</span></button>';
      }).join("");

      updateTimerUI();
      qTimer = setInterval(function () {
        qTimeLeft--;
        updateTimerUI();
        if (qTimeLeft <= 0) {
          clearInterval(qTimer);
          submitAnswer(null, true);
        }
      }, 1000);
    }

    function updateTimerUI() {
      document.getElementById("qTimerNum").textContent = qTimeLeft + " detik";
      const bar = document.getElementById("qTimerBar");
      bar.style.width = ((qTimeLeft / QUESTION_TIME) * 100) + "%";
      bar.style.background = qTimeLeft <= 7 ? "#dc2626" : (qTimeLeft <= 13 ? "#d97706" : "#059669");
    }

    function submitAnswer(key, isTimeout) {
      if (qAnswered) return;
      qAnswered = true;
      clearInterval(qTimer);

      const item = quizList[qIdx];
      const ok = !isTimeout && key === item.ans;
      let base = 0, spd = 0, strk = 0;
      if (ok) {
        qStreak++;
        if (qStreak > qMaxStreak) qMaxStreak = qStreak;
        base = 1000;
        spd = qTimeLeft * 20;
        strk = qStreak > 1 ? Math.min(600, (qStreak - 1) * 150) : 0;
      } else {
        qStreak = 0;
      }
      const gained = base + spd + strk;
      qScore += gained;

      qAnswers.push({
        id: item.orig.id, slideRef: item.orig.slideRef, topic: item.orig.topic,
        question: item.orig.question, opts: item.opts, correctKey: item.ans,
        selectedKey: key, isCorrect: ok, isTimeout: isTimeout,
        timeRemaining: qTimeLeft, totalPoints: gained, explanation: item.orig.explanation
      });

      OPTION_KEYS.forEach(function (k) {
        const btn = document.getElementById("optBtn_" + k);
        btn.disabled = true;
        if (k === item.ans) btn.classList.add("correct");
        else if (k === key && !ok) btn.classList.add("wrong");
      });

      document.getElementById("qMetaScore").textContent = "Skor: " + qScore.toLocaleString("id-ID") + " · Streak: " + qStreak + " · " + getRank(qScore);
      const fb = document.getElementById("qFeedback");
      fb.className = "feedback " + (ok ? "ok" : "err");
      fb.innerHTML = '<strong>' + (ok ? "Jawaban Benar (+" + gained + " poin: " + base + " dasar + " + spd + " kecepatan + " + strk + " streak)" : (isTimeout ? "Waktu Habis! Kunci: " + item.ans : "Kurang Tepat! Kunci: " + item.ans)) + '</strong>' +
        '<p style="margin:8px 0 12px;"><strong>Pembahasan (' + esc(item.orig.slideRef) + '): </strong>' + esc(item.orig.explanation) + '</p>' +
        '<button class="btn btn-dark" onclick="nextQuestion()">' + (qIdx + 1 >= quizList.length ? "Selesai & Simpan ke Google Sheets" : "Soal Berikutnya") + '</button>';
      fb.classList.remove("hidden");
    }

    function nextQuestion() {
      if (qIdx + 1 >= quizList.length) {
        finishQuiz();
      } else {
        qIdx++;
        showQuestion();
      }
    }

    function finishQuiz() {
      document.getElementById("quizActive").classList.add("hidden");
      document.getElementById("quizSummary").classList.remove("hidden");

      const benar = qAnswers.filter(function (a) { return a.isCorrect; }).length;
      const akurasi = Math.round((benar / qAnswers.length) * 100);
      const avgSec = Math.round((qAnswers.reduce(function (s, a) { return s + (QUESTION_TIME - a.timeRemaining); }, 0) / qAnswers.length) * 10) / 10;
      const pangkat = getRank(qScore);

      document.getElementById("summaryHeader").innerHTML =
        '<div class="meta" style="color:#0369a1;">' + esc(playerNama) + ' · NIM ' + esc(playerNim) + '</div>' +
        '<h2 style="font-size:28px;margin-top:4px;">Pangkat: ' + esc(pangkat) + '</h2>' +
        '<div class="mono" style="font-size:22px;font-weight:800;color:#0369a1;margin:8px 0;">Skor Akhir: ' + qScore.toLocaleString("id-ID") + '</div>' +
        '<div class="mono" style="font-size:14px;margin-bottom:12px;">Benar: ' + benar + '/' + qAnswers.length + ' (' + akurasi + '%) · Max Streak: ' + qMaxStreak + 'x · Rata-rata: ' + avgSec + ' dtk/soal</div>' +
        '<div id="saveNote" style="font-size:13px;font-weight:600;color:#475569;margin-bottom:14px;">Menyimpan skor ke Google Sheets...</div>' +
        '<div style="display:flex;gap:10px;flex-wrap:wrap;">' +
        '<button class="btn btn-primary" onclick="switchTab(\\'leaderboard\\')">Lihat Leaderboard</button>' +
        '<button class="btn" onclick="resetQuizSetup()">Ulangi Quiz</button></div>';

      renderReview("all");

      const payload = {
        nama: playerNama, nim: playerNim, skor: qScore, benar: benar,
        totalSoal: qAnswers.length, akurasi: akurasi, maxStreak: qMaxStreak,
        pangkat: pangkat, waktuRataDetik: avgSec
      };

      if (window.google && google.script && google.script.run) {
        google.script.run
          .withSuccessHandler(function () {
            document.getElementById("saveNote").innerHTML = '<span style="color:#047857;">Skor berhasil disimpan ke Google Sheets Leaderboard Bersama.</span>';
          })
          .withFailureHandler(function (err) {
            document.getElementById("saveNote").innerHTML = '<span style="color:#dc2626;">Gagal menyimpan: ' + esc(err.message || err) + '</span>';
          })
          .simpanSkor(payload);
      } else {
        document.getElementById("saveNote").textContent = "Mode offline lokal — deploy di Google Apps Script agar tersimpan ke Google Sheets.";
      }
    }

    function renderReview(mode) {
      const rows = qAnswers.filter(function (a) {
        if (mode === "correct") return a.isCorrect;
        if (mode === "wrong") return !a.isCorrect;
        return true;
      });
      document.getElementById("reviewList").innerHTML = rows.map(function (r) {
        return '<div style="padding:12px 0;border-bottom:1px solid #e2e8f0;">' +
          '<div class="meta">Soal #' + r.id + ' · ' + esc(r.topic) + ' (' + esc(r.slideRef) + ') — <strong style="color:' + (r.isCorrect ? "#047857" : "#dc2626") + ';">' + (r.isCorrect ? "Benar (+" + r.totalPoints + ")" : "Salah/Timeout") + '</strong></div>' +
          '<div style="font-weight:700;margin:4px 0;">' + esc(r.question) + '</div>' +
          '<div style="font-size:13px;">Jawabanmu: <strong>' + (r.selectedKey ? r.selectedKey + ". " + esc(r.opts[r.selectedKey]) : "Tidak dijawab") + '</strong> | Kunci: <strong style="color:#047857;">' + r.correctKey + ". " + esc(r.opts[r.correctKey]) + '</strong></div>' +
          '<div style="font-size:13px;color:#475569;background:#f8fafc;padding:8px 10px;border-radius:8px;margin-top:6px;"><strong>Pembahasan: </strong>' + esc(r.explanation) + '</div>' +
        '</div>';
      }).join("");
    }

    function resetQuizSetup() {
      document.getElementById("quizSummary").classList.add("hidden");
      document.getElementById("quizSetup").classList.remove("hidden");
    }

    // ===== TAB 3: LEADERBOARD =====
    function loadLeaderboard() {
      const box = document.getElementById("leaderboardBody");
      box.textContent = "Memuat data dari Google Sheets...";
      if (!(window.google && google.script && google.script.run)) {
        box.textContent = "Buka aplikasi ini melalui URL Deploy Web App Google Apps Script untuk melihat leaderboard bersama Google Sheets.";
        return;
      }
      google.script.run
        .withSuccessHandler(function (rows) {
          if (!rows || !rows.length) {
            box.textContent = "Belum ada skor mahasiswa yang tercatat di Google Sheets.";
            return;
          }
          box.innerHTML = '<table><thead><tr><th>#</th><th>Nama</th><th>NIM</th><th>Pangkat</th><th>Skor</th><th>Benar</th><th>Streak</th><th>Waktu</th></tr></thead><tbody>' +
            rows.map(function (r, idx) {
              return '<tr><td class="mono"><strong>' + (idx + 1) + '</strong></td>' +
                '<td><strong>' + esc(r.nama) + '</strong><div style="font-size:11px;color:#64748b;">' + esc(r.timestamp) + '</div></td>' +
                '<td class="mono">' + esc(r.nim) + '</td>' +
                '<td>' + esc(r.pangkat) + '</td>' +
                '<td class="mono"><strong>' + Number(r.skor).toLocaleString("id-ID") + '</strong></td>' +
                '<td class="mono">' + r.benar + '/' + r.totalSoal + ' (' + r.akurasi + '%)</td>' +
                '<td class="mono">' + r.maxStreak + 'x</td>' +
                '<td class="mono">' + r.waktuRataDetik + ' dtk</td></tr>';
            }).join("") + '</tbody></table>';
        })
        .withFailureHandler(function (err) {
          box.innerHTML = '<span style="color:#dc2626;">Gagal memuat leaderboard: ' + esc(err.message || err) + '</span>';
        })
        .getLeaderboard();
    }

    renderModules();
    renderObby();
  </script>
</body>
</html>`;
}
