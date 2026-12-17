import { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  FolderPlus,
  Palette,
  Trash2,
  Upload,
  Users,
  X,
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import type { AccentThemeId } from '../../types';

const THEMES: { id: AccentThemeId; name: string; desc: string; swatch: string }[] = [
  { id: 'emerald', name: 'Cartel Emerald', desc: 'Hijau dolar & daun khas bandar', swatch: 'bg-emerald-400' },
  { id: 'cyan', name: 'Heisenberg Ice', desc: 'Biru kristal Meth lab', swatch: 'bg-cyan-400' },
  { id: 'purple', name: 'Shroom Neon', desc: 'Ungu psikedelik Late Night', swatch: 'bg-purple-400' },
  { id: 'gold', name: 'Kingpin Gold', desc: 'Emas sultan Uptown & Manor', swatch: 'bg-amber-400' },
];

export function ProfileBackupModal() {
  const open = useAppStore((s) => s.profileModalOpen);
  const setOpen = useAppStore((s) => s.setProfileModalOpen);
  const accentTheme = useAppStore((s) => s.accentTheme);
  const setAccentTheme = useAppStore((s) => s.setAccentTheme);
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
    a.download = `schedule1-kingpin-backup-${new Date().toISOString().slice(0, 10)}.json`;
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
      className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center sm:p-4 bg-black/80 backdrop-blur-xs animate-fade"
      onClick={() => setOpen(false)}
    >
      <div
        className="bg-[#0e1420] border-t sm:border border-[#26354d] rounded-t-3xl sm:rounded-2xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden pb-safe"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b border-[#1d293d] flex items-center justify-between gap-3 shrink-0 bg-[#131c2c]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl accent-soft-box border flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-slate-100">Profil Save, Tema & Backup</h3>
              <p className="text-xs text-slate-400">
                Ganti tema warna Bandar, kelola save Solo/Co-op, atau transfer data PC ↔ HP.
              </p>
            </div>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="p-2 rounded-xl bg-[#070a0f] hover:bg-[#1a2436] text-slate-300 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 overflow-y-auto space-y-6 flex-1">
          {/* Theme Switcher */}
          <div className="space-y-2.5">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Palette className="w-3.5 h-3.5 text-amber-400" /> Tema Warna Aksen Bandar
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {THEMES.map((t) => {
                const active = accentTheme === t.id;
                return (
                  <button
                    key={t.id}
                    onClick={() => setAccentTheme(t.id)}
                    className={`p-3 rounded-xl border text-left transition flex items-center gap-3 ${
                      active
                        ? 'accent-soft-box'
                        : 'bg-[#070a0f] border-[#1d293d] hover:border-slate-500 text-slate-200'
                    }`}
                  >
                    <span className={`w-5 h-5 rounded-full shrink-0 ${t.swatch}`} />
                    <div className="min-w-0">
                      <div className="text-sm font-extrabold leading-tight">{t.name}</div>
                      <div className="text-xs opacity-75 truncate mt-0.5">{t.desc}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Save Profiles */}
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
                    className={`p-3.5 rounded-xl border flex items-center justify-between gap-3 transition ${
                      active
                        ? 'accent-soft-box'
                        : 'bg-[#070a0f] border-[#1d293d] hover:border-slate-600'
                    }`}
                  >
                    <button onClick={() => switchProfile(p.id)} className="flex-1 text-left min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-extrabold text-slate-100 truncate">{p.name}</span>
                        {active && (
                          <span className="text-[11px] font-bold px-2 py-0.5 rounded-full accent-pill-active flex items-center gap-0.5">
                            <Check className="w-3 h-3" /> Aktif
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-slate-400 mt-1">
                        Hari #{p.dailyRoutine.dayNumber} • {p.savedRecipes.length} Resep Custom •{' '}
                        {roadmapCount}/25 Roadmap
                      </div>
                    </button>
                    {profiles.length > 1 && (
                      <button
                        onClick={() => deleteProfile(p.id)}
                        className="p-2.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 shrink-0"
                        title="Hapus Profil"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex gap-2 pt-1">
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleCreate()}
                placeholder="Nama profil baru (misal: Co-op Bareng Temen)..."
                className="flex-1 bg-[#070a0f] border border-[#1d293d] rounded-xl px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
              />
              <button
                onClick={handleCreate}
                className="px-4 py-2.5 rounded-xl accent-pill-active font-extrabold text-xs sm:text-sm flex items-center gap-1.5 shrink-0"
              >
                <FolderPlus className="w-4 h-4" /> Buat
              </button>
            </div>
          </div>

          {/* Unified Backup & Restore */}
          <div className="bg-[#070a0f] border border-[#1d293d] rounded-2xl p-4 space-y-3">
            <div>
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-cyan-400">
                Backup & Transfer Data PC ↔ HP (JSON)
              </h4>
              <p className="text-xs text-slate-400 mt-0.5">
                Simpan & pindah semua profil, resep custom, checklist dealer, pengaruh Cartel, pin peta, & link gambar.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={handleDownloadJson}
                className="px-3.5 py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/35 text-emerald-300 text-xs font-bold flex items-center gap-1.5"
              >
                <Download className="w-4 h-4" /> Download .JSON
              </button>
              <button
                onClick={handleCopyJson}
                className="px-3.5 py-2 rounded-xl bg-[#131c2c] hover:bg-[#1a263b] border border-[#26354d] text-slate-200 text-xs font-bold flex items-center gap-1.5"
              >
                <Copy className="w-4 h-4" /> Salin JSON
              </button>
              <label className="px-3.5 py-2 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/35 text-cyan-300 text-xs font-bold flex items-center gap-1.5 cursor-pointer">
                <Upload className="w-4 h-4" /> Restore File
                <input
                  type="file"
                  accept="application/json,.json"
                  className="hidden"
                  onChange={(e) => handleImportFile(e.target.files?.[0])}
                />
              </label>
              <button
                onClick={() => setShowImport((v) => !v)}
                className="px-3.5 py-2 rounded-xl bg-[#131c2c] border border-[#26354d] text-slate-300 text-xs font-semibold"
              >
                Tempel Teks
              </button>
            </div>

            {showImport && (
              <div className="space-y-2 pt-2 border-t border-[#1d293d]">
                <textarea
                  rows={4}
                  value={importText}
                  onChange={(e) => setImportText(e.target.value)}
                  placeholder="Tempel hasil Salin JSON di sini..."
                  className="w-full bg-[#0e1420] border border-[#26354d] rounded-xl p-3 text-xs font-mono text-slate-200 focus:outline-none focus:border-cyan-400"
                />
                <div className="flex justify-end gap-2">
                  <button
                    onClick={() => setShowImport(false)}
                    className="px-3 py-1.5 rounded-lg bg-[#131c2c] text-slate-300 text-xs"
                  >
                    Batal
                  </button>
                  <button
                    onClick={handleImportText}
                    className="px-4 py-1.5 rounded-lg bg-cyan-500 text-[#070a0f] text-xs font-extrabold"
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
