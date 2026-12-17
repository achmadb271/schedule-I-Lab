import { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  FolderPlus,
  Trash2,
  Upload,
  Users,
  X,
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

export function ProfileBackupModal() {
  const open = useAppStore((s) => s.profileModalOpen);
  const setOpen = useAppStore((s) => s.setProfileModalOpen);
  const profiles = useAppStore((s) => s.profiles);
  const activeProfileId = useAppStore((s) => s.activeProfileId);
  const createProfile = useAppStore((s) => s.createProfile);
  const switchProfile = useAppStore((s) => s.switchProfile);
  const deleteProfile = useAppStore((s) => s.deleteProfile);
  const exportFullBackup = useAppStore((s) => s.exportFullBackup);
  const importFullBackup = useAppStore((s) => s.importFullBackup);
  const showToast = useAppStore((s) => s.showToast);

  const [newName, setNewName] = useState('');
  const [importText, setImportText] = useState('');
  const [showImport, setShowImport] = useState(false);

  if (!open) return null;

  const handleCreate = () => {
    if (!newName.trim()) {
      showToast('Masukkan nama profil save dulu!', 'warning');
      return;
    }
    createProfile(newName);
    setNewName('');
  };

  const handleDownloadJson = () => {
    const json = exportFullBackup();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `schedule1-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('File backup JSON berhasil diunduh!', 'success');
  };

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(exportFullBackup());
      showToast('Backup JSON disalin ke clipboard!', 'success');
    } catch {
      showToast('Gagal menyalin, pakai tombol Download.', 'warning');
    }
  };

  const handleImportFile = (file: File | undefined) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const ok = importFullBackup(String(reader.result || ''));
      if (ok) {
        showToast('Seluruh data berhasil direstore!', 'success');
        setShowImport(false);
        setImportText('');
      } else {
        showToast('Format file backup tidak valid!', 'warning');
      }
    };
    reader.readAsText(file);
  };

  const handleImportText = () => {
    const ok = importFullBackup(importText);
    if (ok) {
      showToast('Seluruh data berhasil diimpor!', 'success');
      setShowImport(false);
      setImportText('');
    } else {
      showToast('Format JSON tidak valid!', 'warning');
    }
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-xs animate-fade"
      onClick={() => setOpen(false)}
    >
      <div
        className="bg-[#111827] border border-[#1f2d42] rounded-2xl max-w-2xl w-full max-h-[88vh] flex flex-col shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-4 sm:px-5 py-3.5 border-b border-[#1f2d42] flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/35 flex items-center justify-center text-emerald-400">
              <Users className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-slate-100">Save Profiles & Backup Data</h3>
              <p className="text-[11px] text-slate-400">
                Pisahkan progres antar Save Solo / Co-op, dan transfer data antara PC & HP.
              </p>
            </div>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="p-2 rounded-xl bg-[#090d16] hover:bg-[#1a2436] text-slate-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 sm:p-5 overflow-y-auto space-y-5 flex-1">
          {/* Save Profiles List */}
          <div className="space-y-2.5">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Daftar Profil Save ({profiles.length})
            </div>
            <div className="space-y-2">
              {profiles.map((p) => {
                const active = p.id === activeProfileId;
                const roadmapCount = Object.values(p.roadmapDone).filter(Boolean).length;
                return (
                  <div
                    key={p.id}
                    className={`p-3 rounded-xl border flex items-center justify-between gap-3 transition ${
                      active
                        ? 'bg-emerald-500/10 border-emerald-500/50'
                        : 'bg-[#090d16] border-[#1f2d42] hover:border-slate-600'
                    }`}
                  >
                    <button
                      onClick={() => switchProfile(p.id)}
                      className="flex-1 text-left min-w-0"
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-slate-100 truncate">{p.name}</span>
                        {active && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500 text-[#090d16] flex items-center gap-0.5">
                            <Check className="w-3 h-3" /> Aktif
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5">
                        Hari #{p.dailyRoutine.dayNumber} • {p.savedRecipes.length} Resep Custom •{' '}
                        {roadmapCount}/25 Roadmap • {p.customMapPins.length} Pin Peta
                      </div>
                    </button>
                    {profiles.length > 1 && (
                      <button
                        onClick={() => deleteProfile(p.id)}
                        className="p-2 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 transition shrink-0"
                        title="Hapus Profil"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Add Profile */}
            <div className="flex gap-2 pt-1">
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleCreate()}
                placeholder="Nama profil baru (misal: Co-op Bareng Temen)..."
                className="flex-1 bg-[#090d16] border border-[#1f2d42] rounded-xl px-3 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
              />
              <button
                onClick={handleCreate}
                className="px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#090d16] font-bold text-xs flex items-center gap-1.5 shrink-0"
              >
                <FolderPlus className="w-3.5 h-3.5" /> Buat
              </button>
            </div>
          </div>

          {/* Unified Backup & Restore */}
          <div className="bg-[#090d16] border border-[#1f2d42] rounded-2xl p-4 space-y-3">
            <div>
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-cyan-400">
                Backup & Sync PC ↔ HP (All-in-One JSON)
              </h4>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Mencakup seluruh profil, resep custom, checklist dealer, roadmap, ritual harian, pin peta, rencana pabrik, dan link gambar.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={handleDownloadJson}
                className="px-3 py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/35 text-emerald-300 text-xs font-bold flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" /> Download .JSON
              </button>
              <button
                onClick={handleCopyJson}
                className="px-3 py-2 rounded-xl bg-[#1a2436] hover:bg-slate-700 border border-[#1f2d42] text-slate-200 text-xs font-bold flex items-center gap-1.5"
              >
                <Copy className="w-3.5 h-3.5" /> Salin JSON
              </button>
              <label className="px-3 py-2 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/35 text-cyan-300 text-xs font-bold flex items-center gap-1.5 cursor-pointer">
                <Upload className="w-3.5 h-3.5" /> Restore File .JSON
                <input
                  type="file"
                  accept="application/json,.json"
                  className="hidden"
                  onChange={(e) => handleImportFile(e.target.files?.[0])}
                />
              </label>
              <button
                onClick={() => setShowImport((v) => !v)}
                className="px-3 py-2 rounded-xl bg-[#111827] hover:bg-[#1a2436] border border-[#1f2d42] text-slate-300 text-xs font-semibold"
              >
                Tempel Teks JSON
              </button>
            </div>

            {showImport && (
              <div className="space-y-2 pt-2 border-t border-[#1f2d42]">
                <textarea
                  rows={4}
                  value={importText}
                  onChange={(e) => setImportText(e.target.value)}
                  placeholder="Tempel hasil Salin JSON di sini..."
                  className="w-full bg-[#111827] border border-[#1f2d42] rounded-xl p-2.5 text-xs font-mono text-slate-200 focus:outline-none focus:border-cyan-400"
                />
                <div className="flex justify-end gap-2">
                  <button
                    onClick={() => setShowImport(false)}
                    className="px-3 py-1.5 rounded-lg bg-[#1a2436] text-slate-300 text-xs"
                  >
                    Batal
                  </button>
                  <button
                    onClick={handleImportText}
                    className="px-3.5 py-1.5 rounded-lg bg-cyan-500 text-[#090d16] text-xs font-bold"
                  >
                    Terapkan Restore
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
