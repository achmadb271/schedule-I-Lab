import { useEffect, useState } from 'react';
import {
  Copy,
  Download,
  HardDrive,
  Image as ImageIcon,
  RotateCcw,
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
import { useAppStore } from '../../store/useAppStore';
import type { AssetMode } from '../../types';
import { AssetImage } from '../ui/AssetImage';

export function AssetManagerModal() {
  const open = useAppStore((s) => s.assetModalOpen);
  const setOpen = useAppStore((s) => s.setAssetModalOpen);
  const assetConfig = useAppStore((s) => s.assetConfig);
  const updateAssetConfig = useAppStore((s) => s.updateAssetConfig);
  const setAssetCustomLink = useAppStore((s) => s.setAssetCustomLink);
  const resetAssetConfig = useAppStore((s) => s.resetAssetConfig);
  const bumpAssetVersion = useAppStore((s) => s.bumpAssetVersion);
  const showToast = useAppStore((s) => s.showToast);

  const [search, setSearch] = useState('');
  const [cat, setCat] = useState('Semua');
  const [storedSlugs, setStoredSlugs] = useState<Set<string>>(new Set());
  const [showImport, setShowImport] = useState(false);
  const [importText, setImportText] = useState('');

  const refreshStored = async () => {
    try {
      const keys = await listStoredAssetSlugs();
      setStoredSlugs(new Set(keys));
    } catch {
      setStoredSlugs(new Set());
    }
  };

  useEffect(() => {
    if (open) void refreshStored();
  }, [open]);

  if (!open) return null;

  const allSlugs = getAllAssetSlugs();
  const filtered = allSlugs.filter(
    (item) =>
      (cat === 'Semua' || item.cat === cat) &&
      (!search.trim() || `${item.name} ${item.slug} ${item.cat}`.toLowerCase().includes(search.toLowerCase()))
  );

  const handleUploadSingle = async (slug: string, file: File | undefined) => {
    if (!file) return;
    await saveLocalAssetBlob(slug, file);
    await refreshStored();
    bumpAssetVersion();
    showToast(`Gambar offline "${slug}" tersimpan di IndexedDB!`, 'success');
  };

  const handleDeleteOffline = async (slug: string) => {
    await deleteLocalAssetBlob(slug);
    await refreshStored();
    bumpAssetVersion();
    showToast(`Gambar offline "${slug}" dihapus.`, 'info');
  };

  const handleBulkUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const validSlugs = new Set(allSlugs.map((a) => a.slug));
    let matched = 0;
    for (const file of Array.from(files)) {
      const baseName = file.name.replace(/\.[^.]+$/, '').toLowerCase();
      if (validSlugs.has(baseName)) {
        await saveLocalAssetBlob(baseName, file);
        matched++;
      }
    }
    await refreshStored();
    bumpAssetVersion();
    showToast(
      matched > 0
        ? `${matched} gambar otomatis dicocokkan & disimpan offline!`
        : 'Tidak ada nama file yang cocok dengan daftar slug.',
      matched > 0 ? 'success' : 'warning'
    );
  };

  const handleClearAllOffline = async () => {
    await clearAllLocalAssets();
    await refreshStored();
    bumpAssetVersion();
    showToast('Semua gambar offline IndexedDB dihapus.', 'info');
  };

  const handleExportJson = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(assetConfig, null, 2));
      showToast('JSON konfigurasi link gambar disalin!', 'success');
    } catch {
      showToast('Gagal menyalin JSON.', 'warning');
    }
  };

  const handleImportJson = () => {
    try {
      const parsed = JSON.parse(importText.trim());
      updateAssetConfig(parsed);
      setShowImport(false);
      setImportText('');
      showToast('Konfigurasi link gambar berhasil diimpor!', 'success');
    } catch {
      showToast('Format JSON tidak valid!', 'warning');
    }
  };

  const copyFilename = async (filename: string) => {
    try {
      await navigator.clipboard.writeText(filename);
      showToast(`Nama file ${filename} disalin!`, 'info');
    } catch {
      // ignore
    }
  };

  const customLinkCount = Object.keys(assetConfig.customLinks).length;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-2.5 sm:p-4 bg-black/80 backdrop-blur-xs animate-fade"
      onClick={() => setOpen(false)}
    >
      <div
        className="bg-[#111827] border border-[#1f2d42] rounded-2xl max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-4 sm:px-5 py-3.5 border-b border-[#1f2d42] flex items-center justify-between gap-3 shrink-0">
          <div>
            <h3 className="text-base sm:text-lg font-extrabold text-slate-100 flex items-center gap-2">
              <ImageIcon className="w-5 h-5 text-cyan-400" /> Pengaturan Gambar (Offline IndexedDB + GDrive)
            </h3>
            <p className="text-[11px] sm:text-xs text-slate-400">
              Upload gambar langsung ke memori offline HP/PC (IndexedDB) atau tempel link Google Drive.
            </p>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="p-2 rounded-xl bg-[#090d16] hover:bg-[#1a2436] text-slate-400 hover:text-white transition shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 sm:p-5 overflow-y-auto space-y-4 flex-1">
          {/* Source Config */}
          <div className="bg-[#090d16] border border-[#1f2d42] rounded-xl p-3.5 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="text-[11px] font-bold text-slate-400 block mb-1">Mode Sumber Gambar</label>
                <select
                  value={assetConfig.mode}
                  onChange={(e) => updateAssetConfig({ mode: e.target.value as AssetMode })}
                  className="w-full bg-[#111827] border border-[#1f2d42] rounded-lg px-2.5 py-2 text-xs text-slate-100 focus:outline-none focus:border-cyan-400"
                >
                  <option value="auto">Otomatis (Offline DB → GDrive → Lokal → Ikon)</option>
                  <option value="indexeddb">Hanya Gambar Offline (IndexedDB)</option>
                  <option value="gdrive">Hanya Link GDrive / URL Custom</option>
                  <option value="local">Hanya Folder Lokal</option>
                  <option value="icon">Hanya Ikon Fallback (Emoji)</option>
                </select>
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-400 block mb-1">Folder Lokal Item</label>
                <input
                  type="text"
                  value={assetConfig.localPath}
                  onChange={(e) => updateAssetConfig({ localPath: e.target.value })}
                  className="w-full bg-[#111827] border border-[#1f2d42] rounded-lg px-2.5 py-2 text-xs font-mono text-slate-100 focus:outline-none focus:border-cyan-400"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-400 block mb-1">Ekstensi Lokal</label>
                <select
                  value={assetConfig.ext}
                  onChange={(e) => updateAssetConfig({ ext: e.target.value as 'png' | 'jpg' | 'webp' })}
                  className="w-full bg-[#111827] border border-[#1f2d42] rounded-lg px-2.5 py-2 text-xs font-mono text-slate-100 focus:outline-none focus:border-cyan-400"
                >
                  <option value="png">.png</option>
                  <option value="jpg">.jpg</option>
                  <option value="webp">.webp</option>
                </select>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#1f2d42]">
              <div className="flex flex-wrap items-center gap-2">
                <label className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-[#090d16] text-xs font-extrabold cursor-pointer flex items-center gap-1.5">
                  <Upload className="w-3.5 h-3.5" /> Bulk Upload Offline (Multi-File)
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    className="hidden"
                    onChange={(e) => void handleBulkUpload(e.target.files)}
                  />
                </label>
                <button
                  onClick={handleExportJson}
                  className="px-3 py-1.5 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/35 text-cyan-300 text-xs font-bold flex items-center gap-1"
                >
                  <Download className="w-3.5 h-3.5" /> Export Link
                </button>
                <button
                  onClick={() => setShowImport((v) => !v)}
                  className="px-3 py-1.5 rounded-lg bg-[#1a2436] hover:bg-slate-700 border border-[#1f2d42] text-slate-200 text-xs font-bold"
                >
                  Import Link
                </button>
                {storedSlugs.size > 0 && (
                  <button
                    onClick={handleClearAllOffline}
                    className="px-2.5 py-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-400 text-xs font-semibold flex items-center gap-1"
                  >
                    <Trash2 className="w-3 h-3" /> Hapus DB ({storedSlugs.size})
                  </button>
                )}
                <button
                  onClick={resetAssetConfig}
                  className="px-2.5 py-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-400 text-xs font-semibold flex items-center gap-1"
                >
                  <RotateCcw className="w-3 h-3" /> Reset Link
                </button>
              </div>
              <span className="text-[11px] font-mono text-slate-400">
                <b className="text-emerald-400">{storedSlugs.size}</b> offline •{' '}
                <b className="text-cyan-300">{customLinkCount}</b> link
              </span>
            </div>

            {showImport && (
              <div className="space-y-2 pt-2 border-t border-[#1f2d42]">
                <textarea
                  rows={3}
                  value={importText}
                  onChange={(e) => setImportText(e.target.value)}
                  placeholder="Tempel JSON hasil Export Link di sini..."
                  className="w-full bg-[#111827] border border-[#1f2d42] rounded-lg p-2.5 text-xs font-mono text-slate-100 focus:outline-none focus:border-cyan-400"
                />
                <div className="flex justify-end gap-2">
                  <button
                    onClick={() => setShowImport(false)}
                    className="px-3 py-1.5 rounded-lg bg-[#1a2436] text-slate-300 text-xs"
                  >
                    Batal
                  </button>
                  <button
                    onClick={handleImportJson}
                    className="px-3.5 py-1.5 rounded-lg bg-cyan-500 text-[#090d16] text-xs font-bold"
                  >
                    Terapkan Import
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Filter Slugs */}
          <div className="flex flex-col sm:flex-row gap-2.5">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari nama item atau slug (contoh: hyland-map, og-kush)..."
              className="flex-1 bg-[#090d16] border border-[#1f2d42] rounded-xl px-3.5 py-2 text-xs text-slate-100 focus:outline-none focus:border-cyan-400"
            />
            <select
              value={cat}
              onChange={(e) => setCat(e.target.value)}
              className="bg-[#090d16] border border-[#1f2d42] rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-400"
            >
              <option value="Semua">Semua Kategori ({allSlugs.length})</option>
              <option value="Map">Peta Kota</option>
              <option value="Produk Dasar">Produk Dasar</option>
              <option value="Bahan Campuran">16 Bahan Campuran</option>
              <option value="Peralatan">Peralatan & Mesin</option>
              <option value="Alat & Kendaraan">Alat & Kendaraan</option>
              <option value="Properti & Bisnis">Properti & Bisnis</option>
            </select>
          </div>

          {/* Slug Rows */}
          <div className="space-y-2">
            {filtered.map((item) => {
              const filename = `${item.slug}.${assetConfig.ext || 'png'}`;
              const curLink = assetConfig.customLinks[item.slug] || '';
              const hasOffline = storedSlugs.has(item.slug);
              return (
                <div
                  key={item.slug}
                  className="bg-[#090d16] border border-[#1f2d42] rounded-xl p-3 flex flex-col md:flex-row md:items-center gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0 md:w-64 shrink-0">
                    <AssetImage
                      slug={item.slug}
                      fallbackEmoji={item.icon}
                      boxClass="w-10 h-10 rounded-xl bg-[#111827] border border-[#1f2d42] text-xl"
                    />
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-slate-100 truncate">{item.name}</div>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <code className="text-[10px] font-mono text-cyan-300 truncate">{filename}</code>
                        <button
                          onClick={() => void copyFilename(filename)}
                          className="text-[10px] px-1.5 py-0.5 rounded bg-[#111827] border border-[#1f2d42] text-slate-300 hover:text-white flex items-center gap-0.5 shrink-0"
                        >
                          <Copy className="w-2.5 h-2.5" />
                        </button>
                      </div>
                      <div className="text-[10px] font-semibold mt-0.5">
                        {hasOffline ? (
                          <span className="text-emerald-400 flex items-center gap-1">
                            <HardDrive className="w-3 h-3" /> Tersimpan Offline (DB)
                          </span>
                        ) : curLink ? (
                          <span className="text-cyan-300">🌐 Link Custom Aktif</span>
                        ) : (
                          <span className="text-slate-500">🎨 Fallback Ikon</span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex-1 flex flex-wrap sm:flex-nowrap items-center gap-2">
                    <label className="px-2.5 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/35 text-emerald-300 text-xs font-bold cursor-pointer flex items-center gap-1 shrink-0">
                      <Upload className="w-3.5 h-3.5" /> Upload
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => void handleUploadSingle(item.slug, e.target.files?.[0])}
                      />
                    </label>
                    {hasOffline && (
                      <button
                        onClick={() => void handleDeleteOffline(item.slug)}
                        className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 shrink-0"
                        title="Hapus gambar offline"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                    <input
                      type="text"
                      defaultValue={curLink}
                      placeholder="Atau tempel link Google Drive / URL gambar..."
                      onBlur={(e) => {
                        const conv = convertDriveUrl(e.target.value);
                        if (conv !== curLink) setAssetCustomLink(item.slug, conv);
                      }}
                      className="flex-1 min-w-[160px] bg-[#111827] border border-[#1f2d42] rounded-lg px-3 py-1.5 text-xs font-mono text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                    />
                    {curLink && (
                      <button
                        onClick={() => setAssetCustomLink(item.slug, '')}
                        className="p-1.5 rounded-lg bg-rose-500/10 text-rose-400 shrink-0"
                        title="Hapus link"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="px-4 sm:px-5 py-3 border-t border-[#1f2d42] bg-[#090d16]/60 flex items-center justify-between gap-2 shrink-0">
          <span className="text-[11px] text-slate-400">
            Tips: Upload ke <b>Offline DB</b> biar gambar tetap tampil walau HP tanpa sinyal!
          </span>
          <button
            onClick={() => setOpen(false)}
            className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#090d16] text-xs font-extrabold"
          >
            Selesai
          </button>
        </div>
      </div>
    </div>
  );
}
