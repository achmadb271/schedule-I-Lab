import { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  FolderPlus,
  HardDrive,
  Image as ImageIcon,
  Layers,
  Moon,
  RotateCcw,
  SlidersHorizontal,
  Smartphone,
  Sun,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  clearAllLocalAssets,
  convertDriveUrl,
  deleteLocalAssetBlob,
  getAllAssetSlugs,
  listStoredAssetSlugs,
  saveLocalAssetBlob,
} from '../../lib/assetDb';
import { useWakeLock } from '../../hooks/useWakeLock';
import { useAppStore } from '../../store/useAppStore';
import type { AssetMode } from '../../types';
import { AssetImage } from '../ui/AssetImage';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export function SettingsModal() {
  const open = useAppStore((s) => s.settingsOpen);
  const initialTab = useAppStore((s) => s.settingsTab);
  const closeSettings = useAppStore((s) => s.closeSettings);
  const colorMode = useAppStore((s) => s.colorMode);
  const setColorMode = useAppStore((s) => s.setColorMode);
  const profiles = useAppStore((s) => s.profiles);
  const activeProfileId = useAppStore((s) => s.activeProfileId);
  const createProfile = useAppStore((s) => s.createProfile);
  const switchProfile = useAppStore((s) => s.switchProfile);
  const deleteProfile = useAppStore((s) => s.deleteProfile);
  const exportFullBackup = useAppStore((s) => s.exportFullBackup);
  const importFullBackup = useAppStore((s) => s.importFullBackup);
  const assetConfig = useAppStore((s) => s.assetConfig);
  const updateAssetConfig = useAppStore((s) => s.updateAssetConfig);
  const setAssetCustomLink = useAppStore((s) => s.setAssetCustomLink);
  const resetAssetConfig = useAppStore((s) => s.resetAssetConfig);
  const bumpAssetVersion = useAppStore((s) => s.bumpAssetVersion);
  const showToast = useAppStore((s) => s.showToast);

  const wakeLock = useWakeLock();
  const [tab, setTab] = useState<'general' | 'profiles' | 'assets'>(initialTab);
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);

  // Profiles state
  const [newProfileName, setNewProfileName] = useState('');
  const [importText, setImportText] = useState('');
  const [showImport, setShowImport] = useState(false);

  // Assets state
  const [assetSearch, setAssetSearch] = useState('');
  const [assetCat, setAssetCat] = useState('Semua');
  const [storedSlugs, setStoredSlugs] = useState<Set<string>>(new Set());

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab, open]);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const refreshStored = async () => {
    try {
      setStoredSlugs(new Set(await listStoredAssetSlugs()));
    } catch {
      setStoredSlugs(new Set());
    }
  };

  useEffect(() => {
    if (open && tab === 'assets') void refreshStored();
  }, [open, tab]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeSettings();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, closeSettings]);

  if (!open) return null;

  const allSlugs = getAllAssetSlugs();
  const filteredSlugs = allSlugs.filter(
    (item) =>
      (assetCat === 'Semua' || item.cat === assetCat) &&
      (!assetSearch.trim() ||
        `${item.name} ${item.slug} ${item.cat}`.toLowerCase().includes(assetSearch.toLowerCase()))
  );

  const handleToggleWakeLock = async () => {
    if (!wakeLock.supported) {
      showToast('Browser ini belum mendukung Wake Lock', 'warning');
      return;
    }
    const on = await wakeLock.toggle();
    showToast(on ? 'Layar dijaga tetap menyala' : 'Wake Lock dimatikan', on ? 'success' : 'info');
  };

  const handleInstallPwa = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    setDeferredPrompt(null);
  };

  const handleDownloadJson = () => {
    const blob = new Blob([exportFullBackup()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `schedule1-atlas-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Backup JSON berhasil diunduh', 'success');
  };

  const handleImportFile = (file: File | undefined) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const ok = importFullBackup(String(reader.result || ''));
      showToast(ok ? 'Data berhasil direstore' : 'Format JSON tidak valid', ok ? 'success' : 'warning');
    };
    reader.readAsText(file);
  };

  const handleUploadSingle = async (slug: string, file: File | undefined) => {
    if (!file) return;
    await saveLocalAssetBlob(slug, file);
    await refreshStored();
    bumpAssetVersion();
    showToast(`Gambar "${slug}" disimpan offline`, 'success');
  };

  const handleBulkUpload = async (files: FileList | null) => {
    if (!files?.length) return;
    const valid = new Set(allSlugs.map((a) => a.slug));
    let count = 0;
    for (const file of Array.from(files)) {
      const base = file.name.replace(/\.[^.]+$/, '').toLowerCase();
      if (valid.has(base)) {
        await saveLocalAssetBlob(base, file);
        count++;
      }
    }
    await refreshStored();
    bumpAssetVersion();
    showToast(
      count > 0 ? `${count} gambar dicocokkan & disimpan offline` : 'Tidak ada nama file yang cocok dengan slug',
      count > 0 ? 'success' : 'warning'
    );
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center sm:p-4 bg-black/65 backdrop-blur-xs"
      onClick={closeSettings}
    >
      <div
        className="atlas-surface rounded-t-2xl sm:rounded-2xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden pb-safe"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-[var(--border-hairline)] flex items-center justify-between gap-3 shrink-0">
          <div>
            <h2 className="text-lg font-bold atlas-text">Pengaturan Atlas</h2>
            <p className="text-xs atlas-muted">Tampilan, profil save, backup, dan aset gambar offline.</p>
          </div>
          <button
            onClick={closeSettings}
            className="p-2 rounded-lg atlas-subtle atlas-text-2 hover:text-[var(--text-primary)]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Clean Tab Bar */}
        <div className="px-5 border-b border-[var(--border-hairline)] flex items-center gap-1 shrink-0 overflow-x-auto no-scrollbar">
          {(
            [
              { id: 'general', label: 'Tampilan & Perangkat', icon: SlidersHorizontal },
              { id: 'profiles', label: 'Save Profiles & Backup', icon: Layers },
              { id: 'assets', label: 'Gambar Offline & GDrive', icon: ImageIcon },
            ] as const
          ).map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`px-3.5 py-3 text-xs sm:text-sm font-semibold border-b-2 transition whitespace-nowrap flex items-center gap-1.5 ${
                  active
                    ? 'border-[var(--accent)] text-[var(--accent)]'
                    : 'border-transparent atlas-text-2 hover:text-[var(--text-primary)]'
                }`}
              >
                <Icon className="w-4 h-4" strokeWidth={1.75} />
                {t.label}
              </button>
            );
          })}
        </div>

        {/* Body */}
        <div className="p-5 overflow-y-auto flex-1 space-y-5">
          {tab === 'general' && (
            <div className="space-y-5">
              {/* Dark / Light Mode */}
              <div className="space-y-2.5">
                <div className="text-xs font-semibold uppercase tracking-wider atlas-muted">
                  Mode Warna
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    onClick={() => setColorMode('dark')}
                    className={`p-4 rounded-xl border text-left transition flex items-start gap-3 ${
                      colorMode === 'dark' ? 'atlas-pill-accent' : 'atlas-subtle'
                    }`}
                  >
                    <Moon className="w-5 h-5 shrink-0 mt-0.5" strokeWidth={1.75} />
                    <div>
                      <div className="text-sm font-bold atlas-text">Dark — Obsidian & Brass</div>
                      <div className="text-xs atlas-text-2 mt-0.5">
                        Arang gelap matte dengan aksen kuningan hangat. Nyaman saat main malam.
                      </div>
                    </div>
                  </button>
                  <button
                    onClick={() => setColorMode('light')}
                    className={`p-4 rounded-xl border text-left transition flex items-start gap-3 ${
                      colorMode === 'light' ? 'atlas-pill-accent' : 'atlas-subtle'
                    }`}
                  >
                    <Sun className="w-5 h-5 shrink-0 mt-0.5" strokeWidth={1.75} />
                    <div>
                      <div className="text-sm font-bold atlas-text">Light — Archival Paper</div>
                      <div className="text-xs atlas-text-2 mt-0.5">
                        Kertas hangat dengan tinta arang. Sangat nyaman buat baca artikel Atlas.
                      </div>
                    </div>
                  </button>
                </div>
              </div>

              {/* Wake Lock & PWA */}
              <div className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
                <div className="py-4 flex items-center justify-between gap-4">
                  <div>
                    <div className="text-sm font-semibold atlas-text flex items-center gap-2">
                      <Smartphone className="w-4 h-4 atlas-muted" /> Screen Wake Lock (Companion HP)
                    </div>
                    <p className="text-xs atlas-text-2 mt-0.5">
                      Menjaga layar HP tetap menyala saat ditaruh di sebelah monitor PC sambil main.
                    </p>
                  </div>
                  <button
                    onClick={() => void handleToggleWakeLock()}
                    className={`px-3.5 py-2 rounded-lg text-xs font-semibold shrink-0 transition ${
                      wakeLock.active ? 'atlas-btn-accent' : 'atlas-elevated atlas-text'
                    }`}
                  >
                    {wakeLock.active ? 'Aktif' : 'Aktifkan'}
                  </button>
                </div>

                {deferredPrompt && (
                  <div className="py-4 flex items-center justify-between gap-4">
                    <div>
                      <div className="text-sm font-semibold atlas-text">Install Schedule I Atlas (PWA)</div>
                      <p className="text-xs atlas-text-2 mt-0.5">
                        Pasang ke layar utama HP/PC agar jalan fullscreen dan 100% offline.
                      </p>
                    </div>
                    <button
                      onClick={() => void handleInstallPwa()}
                      className="px-3.5 py-2 rounded-lg atlas-btn-accent text-xs font-semibold shrink-0"
                    >
                      Install App
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {tab === 'profiles' && (
            <div className="space-y-5">
              <div className="space-y-2.5">
                <div className="text-xs font-semibold uppercase tracking-wider atlas-muted">
                  Save Profiles ({profiles.length})
                </div>
                <div className="space-y-2">
                  {profiles.map((p) => {
                    const active = p.id === activeProfileId;
                    return (
                      <div
                        key={p.id}
                        className={`p-3.5 rounded-xl border flex items-center justify-between gap-3 ${
                          active ? 'atlas-pill-accent' : 'atlas-subtle'
                        }`}
                      >
                        <button
                          onClick={() => switchProfile(p.id)}
                          className="flex-1 text-left min-w-0"
                        >
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold atlas-text truncate">{p.name}</span>
                            {active && (
                              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md atlas-btn-accent inline-flex items-center gap-1">
                                <Check className="w-3 h-3" /> Aktif
                              </span>
                            )}
                          </div>
                          <div className="text-xs atlas-text-2 mt-0.5">
                            Hari #{p.dailyRoutine.dayNumber} · {p.savedRecipes.length} resep custom ·{' '}
                            {Object.values(p.roadmapDone).filter(Boolean).length}/25 roadmap
                          </div>
                        </button>
                        {profiles.length > 1 && (
                          <button
                            onClick={() => deleteProfile(p.id)}
                            className="p-2 rounded-lg atlas-pill-danger"
                            title="Hapus profil"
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
                    value={newProfileName}
                    onChange={(e) => setNewProfileName(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && newProfileName.trim()) {
                        createProfile(newProfileName);
                        setNewProfileName('');
                      }
                    }}
                    placeholder="Nama profil baru (misal: Co-op Bareng Teman)..."
                    className="flex-1 atlas-subtle rounded-xl px-3.5 py-2.5 text-sm atlas-text placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)]"
                  />
                  <button
                    onClick={() => {
                      if (!newProfileName.trim()) return;
                      createProfile(newProfileName);
                      setNewProfileName('');
                    }}
                    className="px-4 py-2.5 rounded-xl atlas-btn-accent text-xs sm:text-sm font-semibold flex items-center gap-1.5 shrink-0"
                  >
                    <FolderPlus className="w-4 h-4" /> Buat
                  </button>
                </div>
              </div>

              <div className="pt-4 border-t border-[var(--border-hairline)] space-y-3">
                <div>
                  <h3 className="text-sm font-bold atlas-text">Backup & Transfer Data PC ↔ HP</h3>
                  <p className="text-xs atlas-text-2 mt-0.5">
                    Simpan seluruh profil, resep, checklist harian, pengaruh Cartel, pin peta, dan link gambar ke 1 file JSON.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={handleDownloadJson}
                    className="px-3.5 py-2 rounded-xl atlas-btn-accent text-xs font-semibold flex items-center gap-1.5"
                  >
                    <Download className="w-4 h-4" /> Download .JSON
                  </button>
                  <button
                    onClick={async () => {
                      await navigator.clipboard.writeText(exportFullBackup());
                      showToast('JSON backup disalin', 'success');
                    }}
                    className="px-3.5 py-2 rounded-xl atlas-elevated text-xs font-semibold atlas-text flex items-center gap-1.5"
                  >
                    <Copy className="w-4 h-4" /> Salin JSON
                  </button>
                  <label className="px-3.5 py-2 rounded-xl atlas-elevated text-xs font-semibold atlas-text flex items-center gap-1.5 cursor-pointer">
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
                    className="px-3.5 py-2 rounded-xl atlas-subtle text-xs font-semibold atlas-text-2"
                  >
                    Tempel Teks
                  </button>
                </div>

                {showImport && (
                  <div className="space-y-2">
                    <textarea
                      rows={4}
                      value={importText}
                      onChange={(e) => setImportText(e.target.value)}
                      placeholder="Tempel JSON hasil Salin JSON..."
                      className="w-full atlas-subtle rounded-xl p-3 text-xs font-mono atlas-text focus:outline-none focus:border-[var(--accent)]"
                    />
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => setShowImport(false)}
                        className="px-3 py-1.5 rounded-lg atlas-elevated text-xs atlas-text-2"
                      >
                        Batal
                      </button>
                      <button
                        onClick={() => {
                          const ok = importFullBackup(importText);
                          showToast(ok ? 'Data direstore' : 'JSON tidak valid', ok ? 'success' : 'warning');
                          if (ok) {
                            setShowImport(false);
                            setImportText('');
                          }
                        }}
                        className="px-4 py-1.5 rounded-lg atlas-btn-accent text-xs font-semibold"
                      >
                        Terapkan
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {tab === 'assets' && (
            <div className="space-y-4">
              <div className="atlas-subtle rounded-xl p-3.5 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="text-xs font-semibold atlas-muted block mb-1">Mode Sumber</label>
                    <select
                      value={assetConfig.mode}
                      onChange={(e) => updateAssetConfig({ mode: e.target.value as AssetMode })}
                      className="w-full atlas-surface rounded-lg px-2.5 py-2 text-xs atlas-text"
                    >
                      <option value="auto">Otomatis (Offline DB → GDrive → Lokal → Monogram)</option>
                      <option value="indexeddb">Hanya Offline DB</option>
                      <option value="gdrive">Hanya Link GDrive / URL</option>
                      <option value="local">Hanya Folder Lokal</option>
                      <option value="icon">Hanya Monogram</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold atlas-muted block mb-1">Folder Lokal</label>
                    <input
                      type="text"
                      value={assetConfig.localPath}
                      onChange={(e) => updateAssetConfig({ localPath: e.target.value })}
                      className="w-full atlas-surface rounded-lg px-2.5 py-2 text-xs font-mono atlas-text"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold atlas-muted block mb-1">Ekstensi</label>
                    <select
                      value={assetConfig.ext}
                      onChange={(e) =>
                        updateAssetConfig({ ext: e.target.value as 'png' | 'jpg' | 'webp' })
                      }
                      className="w-full atlas-surface rounded-lg px-2.5 py-2 text-xs font-mono atlas-text"
                    >
                      <option value="png">.png</option>
                      <option value="jpg">.jpg</option>
                      <option value="webp">.webp</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--border-hairline)]">
                  <div className="flex flex-wrap gap-2">
                    <label className="px-3 py-1.5 rounded-lg atlas-btn-accent text-xs font-semibold cursor-pointer flex items-center gap-1.5">
                      <Upload className="w-3.5 h-3.5" /> Bulk Upload Offline
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        className="hidden"
                        onChange={(e) => void handleBulkUpload(e.target.files)}
                      />
                    </label>
                    {storedSlugs.size > 0 && (
                      <button
                        onClick={async () => {
                          await clearAllLocalAssets();
                          await refreshStored();
                          bumpAssetVersion();
                          showToast('Semua gambar offline dihapus', 'info');
                        }}
                        className="px-3 py-1.5 rounded-lg atlas-pill-danger text-xs font-semibold"
                      >
                        Hapus DB ({storedSlugs.size})
                      </button>
                    )}
                    <button
                      onClick={resetAssetConfig}
                      className="px-3 py-1.5 rounded-lg atlas-elevated text-xs font-semibold atlas-text-2 flex items-center gap-1"
                    >
                      <RotateCcw className="w-3.5 h-3.5" /> Reset Link
                    </button>
                  </div>
                  <span className="text-xs font-mono atlas-muted">
                    {storedSlugs.size} offline · {Object.keys(assetConfig.customLinks).length} link
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={assetSearch}
                  onChange={(e) => setAssetSearch(e.target.value)}
                  placeholder="Cari nama item atau slug (contoh: hyland-map)..."
                  className="flex-1 atlas-subtle rounded-xl px-3.5 py-2 text-xs sm:text-sm atlas-text focus:outline-none focus:border-[var(--accent)]"
                />
                <select
                  value={assetCat}
                  onChange={(e) => setAssetCat(e.target.value)}
                  className="atlas-subtle rounded-xl px-3 py-2 text-xs sm:text-sm atlas-text"
                >
                  <option value="Semua">Semua ({allSlugs.length})</option>
                  <option value="Peta">Peta</option>
                  <option value="Produk Dasar">Produk Dasar</option>
                  <option value="Bahan Campuran">Bahan Campuran</option>
                  <option value="Peralatan & Mesin">Peralatan & Mesin</option>
                  <option value="Kendaraan">Kendaraan</option>
                  <option value="Senjata">Senjata</option>
                  <option value="Properti">Properti</option>
                  <option value="Cuci Uang">Cuci Uang</option>
                </select>
              </div>

              <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                {filteredSlugs.map((item) => {
                  const hasOffline = storedSlugs.has(item.slug);
                  const curLink = assetConfig.customLinks[item.slug] || '';
                  return (
                    <div
                      key={item.slug}
                      className="atlas-subtle rounded-xl p-3 flex flex-col sm:flex-row sm:items-center gap-3"
                    >
                      <div className="flex items-center gap-3 sm:w-56 shrink-0 min-w-0">
                        <AssetImage slug={item.slug} label={item.name} boxClass="w-9 h-9 rounded-lg text-xs" />
                        <div className="min-w-0">
                          <div className="text-xs font-bold atlas-text truncate">{item.name}</div>
                          <div className="text-[11px] font-mono atlas-muted truncate">
                            {item.slug}.{assetConfig.ext}
                          </div>
                          {hasOffline && (
                            <div className="text-[10px] font-semibold text-[var(--profit)] flex items-center gap-1">
                              <HardDrive className="w-3 h-3" /> Offline DB
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="flex-1 flex items-center gap-2">
                        <label className="px-2.5 py-1.5 rounded-lg atlas-pill-accent text-xs font-semibold cursor-pointer shrink-0">
                          Upload
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => void handleUploadSingle(item.slug, e.target.files?.[0])}
                          />
                        </label>
                        {hasOffline && (
                          <button
                            onClick={async () => {
                              await deleteLocalAssetBlob(item.slug);
                              await refreshStored();
                              bumpAssetVersion();
                            }}
                            className="p-1.5 rounded-lg atlas-pill-danger shrink-0"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                        <input
                          type="text"
                          defaultValue={curLink}
                          placeholder="Tempel link Google Drive / URL..."
                          onBlur={(e) => {
                            const conv = convertDriveUrl(e.target.value);
                            if (conv !== curLink) setAssetCustomLink(item.slug, conv);
                          }}
                          className="flex-1 min-w-[120px] atlas-surface rounded-lg px-2.5 py-1.5 text-xs font-mono atlas-text"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
