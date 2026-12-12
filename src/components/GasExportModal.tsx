import { useMemo, useState } from 'react';
import { Check, Copy, Download, FileCode2, X } from 'lucide-react';
import { generateCodeGs, generateIndexHtml } from '../utils/gasGenerator';

interface GasExportModalProps {
  open: boolean;
  onClose: () => void;
}

export function GasExportModal({ open, onClose }: GasExportModalProps) {
  const [activeFile, setActiveFile] = useState<'code' | 'index'>('code');
  const [spreadsheetId, setSpreadsheetId] = useState('ISI_ID_SPREADSHEET_GOOGLE_ANDA');
  const [copied, setCopied] = useState(false);

  const codeGsContent = useMemo(() => generateCodeGs(spreadsheetId), [spreadsheetId]);
  const indexHtmlContent = useMemo(() => generateIndexHtml(), []);

  if (!open) return null;

  const currentContent = activeFile === 'code' ? codeGsContent : indexHtmlContent;
  const currentFilename = activeFile === 'code' ? 'Code.gs' : 'Index.html';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentContent);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = currentContent;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([currentContent], {
      type: activeFile === 'code' ? 'text/plain;charset=utf-8' : 'text/html;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = currentFilename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="gas-modal-title"
    >
      <div className="bg-white border-2 border-slate-300 rounded-2xl shadow-2xl w-full max-w-5xl max-h-[90vh] flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between gap-4 border-b-2 border-slate-800">
          <div className="flex items-center gap-3">
            <FileCode2 className="w-5 h-5 text-sky-400 shrink-0" />
            <div>
              <h2 id="gas-modal-title" className="font-display text-lg sm:text-xl font-bold">
                Kode Siap Deploy — Google Apps Script Web App
              </h2>
              <p className="text-xs text-slate-300">
                Lengkap dengan Code.gs (Google Sheets Leaderboard) & Index.html (8 Modul + Obby + 50 Soal A–E)
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup panel kode"
            className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Deployment Steps + Spreadsheet ID Config */}
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs text-slate-700">
            <div>
              <strong className="text-slate-900 block">1. Buat Google Sheets</strong>
              Salin ID dari URL spreadsheet (`/d/<strong>ID_INI</strong>/edit`).
            </div>
            <div>
              <strong className="text-slate-900 block">2. Buka Apps Script</strong>
              Klik menu <em>Ekstensi → Apps Script</em> di Google Sheets.
            </div>
            <div>
              <strong className="text-slate-900 block">3. Tempel 2 File</strong>
              Tempel <code className="font-mono-data">Code.gs</code> dan buat file HTML bernama{' '}
              <code className="font-mono-data">Index</code>.
            </div>
            <div>
              <strong className="text-slate-900 block">4. Deploy Web App</strong>
              Klik <em>Terapkan → Deployment Baru → Aplikasi Web</em> (Akses: Siapa saja).
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-200">
            <div className="flex items-center gap-1 bg-slate-200/80 p-1 rounded-lg self-start">
              <button
                type="button"
                onClick={() => {
                  setActiveFile('code');
                  setCopied(false);
                }}
                className={`px-3.5 py-1.5 rounded-md text-xs font-bold transition-colors whitespace-nowrap ${
                  activeFile === 'code'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Code.gs (Backend Sheets)
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveFile('index');
                  setCopied(false);
                }}
                className={`px-3.5 py-1.5 rounded-md text-xs font-bold transition-colors whitespace-nowrap ${
                  activeFile === 'index'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Index.html (UI + 50 Soal)
              </button>
            </div>

            {activeFile === 'code' && (
              <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 flex-1 sm:max-w-md">
                <span className="whitespace-nowrap">ID Spreadsheet:</span>
                <input
                  type="text"
                  value={spreadsheetId}
                  onChange={(e) => setSpreadsheetId(e.target.value)}
                  className="w-full px-3 py-1.5 rounded-lg border border-slate-300 bg-white font-mono-data text-xs text-slate-900 focus:outline-none focus:border-sky-600"
                />
              </label>
            )}

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => void handleCopy()}
                className="voxel-btn inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold border-2 border-sky-800 shadow-[0_2px_0_#075985]"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Tersalin' : `Salin ${currentFilename}`}
              </button>
              <button
                type="button"
                onClick={handleDownload}
                className="voxel-btn inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white hover:bg-slate-100 text-slate-900 text-xs font-bold border-2 border-slate-300 shadow-[0_2px_0_#CBD5E1]"
              >
                <Download className="w-3.5 h-3.5" />
                Unduh
              </button>
            </div>
          </div>
        </div>

        {/* Code Viewer */}
        <div className="flex-1 overflow-auto bg-slate-950 p-5">
          <pre className="font-mono-data text-xs text-slate-100 leading-relaxed whitespace-pre">
            <code>{currentContent}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}
