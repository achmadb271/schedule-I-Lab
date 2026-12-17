import { useState, type MouseEvent } from 'react';
import { TransformComponent, TransformWrapper } from 'react-zoom-pan-pinch';
import {
  Handshake,
  Map as MapIcon,
  MapPinPlus,
  RotateCcw,
  Trash2,
  ZoomIn,
  ZoomOut,
  X,
} from 'lucide-react';
import { MAP_LOCATIONS } from '../../data/map';
import { useAssetUrl } from '../../hooks/useAssetUrl';
import { useActiveProfile, useAppStore } from '../../store/useAppStore';
import type { MapCategory } from '../../types';

const MAP_CATEGORIES: ('Semua' | MapCategory)[] = [
  'Semua',
  'Properti',
  'Toko & Supplier',
  'Cuci Uang',
  'Zona Dealer',
  'Pin Kustom',
];

const COLOR_MAP: Record<MapCategory, string> = {
  Properti: '#10b981',
  'Toko & Supplier': '#06b6d4',
  'Cuci Uang': '#f59e0b',
  'Zona Dealer': '#a855f7',
  'Pin Kustom': '#f43f5e',
};

const PIN_ICONS = ['📌', '📦', '🚔', '⚡', '💰', '⭐', '🧪', '🏠'];
const DISTRICTS = ['Northtown', 'Westville', 'Downtown', 'Docks', 'Suburbia', 'Uptown'];

export function MapView() {
  const mapFilter = useAppStore((s) => s.mapFilter);
  const setMapFilter = useAppStore((s) => s.setMapFilter);
  const mapDisplayMode = useAppStore((s) => s.mapDisplayMode);
  const setMapDisplayMode = useAppStore((s) => s.setMapDisplayMode);
  const selectedMapLocId = useAppStore((s) => s.selectedMapLocId);
  const setSelectedMapLocId = useAppStore((s) => s.setSelectedMapLocId);
  const setActiveTab = useAppStore((s) => s.setActiveTab);
  const addCustomMapPin = useAppStore((s) => s.addCustomMapPin);
  const deleteCustomMapPin = useAppStore((s) => s.deleteCustomMapPin);
  const setAssetModalOpen = useAppStore((s) => s.setAssetModalOpen);
  const profile = useActiveProfile();

  const { url: mapImgUrl } = useAssetUrl('hyland-map');
  const [imgFailed, setImgFailed] = useState(false);

  // Add Custom Pin Mode
  const [addingPin, setAddingPin] = useState(false);
  const [draftCoord, setDraftCoord] = useState<{ x: number; y: number } | null>(null);
  const [pinName, setPinName] = useState('');
  const [pinDistrict, setPinDistrict] = useState('Northtown');
  const [pinIcon, setPinIcon] = useState('📌');
  const [pinNote, setPinNote] = useState('');

  const allLocations = [...MAP_LOCATIONS, ...profile.customMapPins];
  const visible = allLocations.filter((m) => mapFilter === 'Semua' || m.cat === mapFilter);
  const selectedLoc =
    allLocations.find((m) => m.id === selectedMapLocId) || visible[0] || MAP_LOCATIONS[0];

  const showCustomImg = mapDisplayMode === 'img' && !!mapImgUrl && !imgFailed;

  const handleSvgClick = (e: MouseEvent<SVGSVGElement>) => {
    if (!addingPin) return;
    const svg = e.currentTarget;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const ctm = svg.getScreenCTM();
    if (!ctm) return;
    const svgP = pt.matrixTransform(ctm.inverse());
    const x = Math.round(Math.max(20, Math.min(780, svgP.x)));
    const y = Math.round(Math.max(20, Math.min(480, svgP.y)));
    setDraftCoord({ x, y });
    setPinName('');
    setPinNote('');
  };

  const handleSaveCustomPin = () => {
    if (!draftCoord || !pinName.trim()) return;
    addCustomMapPin({
      name: pinName.trim(),
      district: pinDistrict,
      x: draftCoord.x,
      y: draftCoord.y,
      price: 'Catatan Pribadi',
      icon: pinIcon,
      desc: pinNote.trim() || 'Pin lokasi pribadi di Hyland Point.',
      tip: 'Pin kustom tersimpan di profil save aktif.',
    });
    setDraftCoord(null);
    setAddingPin(false);
  };

  return (
    <section className="space-y-5 animate-fade">
      {/* Map Controls Header */}
      <div className="bg-[#111827] border border-[#1f2d42] rounded-2xl p-4 sm:p-5 space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-extrabold text-slate-100 flex items-center gap-2">
              <MapIcon className="w-5 h-5 text-emerald-400" /> Peta Interaktif Hyland Point
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Pinch-to-zoom & geser peta. 24 pin penting + {profile.customMapPins.length} pin kustom pribadimu.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => {
                setAddingPin((v) => !v);
                setDraftCoord(null);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition flex items-center gap-1.5 ${
                addingPin
                  ? 'bg-rose-500 text-white border-rose-500'
                  : 'bg-rose-500/15 hover:bg-rose-500/25 border-rose-500/35 text-rose-300'
              }`}
            >
              {addingPin ? <X className="w-3.5 h-3.5" /> : <MapPinPlus className="w-3.5 h-3.5" />}
              {addingPin ? 'Batal Tambah Pin' : 'Tambah Pin Kustom'}
            </button>
            <div className="flex items-center bg-[#090d16] border border-[#1f2d42] p-1 rounded-xl">
              <button
                onClick={() => setMapDisplayMode('svg')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                  mapDisplayMode === 'svg' ? 'bg-emerald-500 text-[#090d16]' : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                📐 Vektor SVG
              </button>
              <button
                onClick={() => {
                  setImgFailed(false);
                  setMapDisplayMode('img');
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                  mapDisplayMode === 'img' ? 'bg-emerald-500 text-[#090d16]' : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                🖼️ Screenshot
              </button>
            </div>
          </div>
        </div>

        {addingPin && (
          <div className="px-3 py-2 rounded-xl bg-rose-500/15 border border-rose-500/40 text-xs text-rose-200 font-semibold">
            📍 Mode Tambah Pin aktif: <b>Klik / Tap langsung di titik mana saja pada peta</b> untuk menaruh pin pribadimu (misal lokasi Dead Drop / Patroli Polisi).
          </div>
        )}

        <div className="flex flex-wrap items-center gap-1.5">
          {MAP_CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setMapFilter(c)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition border ${
                mapFilter === c
                  ? 'bg-emerald-500 text-[#090d16] border-emerald-500 font-bold'
                  : 'bg-[#090d16] text-slate-300 border-[#1f2d42] hover:border-slate-500'
              }`}
            >
              {c === 'Pin Kustom' ? `${c} (${profile.customMapPins.length})` : c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Zoomable Map Canvas */}
        <div className="lg:col-span-8 bg-[#111827] border border-[#1f2d42] rounded-2xl p-3 sm:p-4 overflow-hidden">
          <div className="relative w-full aspect-[16/10] bg-[#070b13] rounded-xl border border-[#1f2d42] overflow-hidden">
            {mapDisplayMode === 'img' && !showCustomImg && (
              <div className="absolute top-2.5 left-2.5 z-20 px-2.5 py-1.5 rounded-lg bg-[#090d16]/90 border border-amber-500/40 text-[11px] text-amber-300 flex items-center gap-2">
                <span>
                  Gambar <code className="font-mono">hyland-map</code> belum diupload.
                </span>
                <button
                  onClick={() => setAssetModalOpen(true)}
                  className="underline font-bold text-cyan-300"
                >
                  Upload Sekarang
                </button>
              </div>
            )}

            <TransformWrapper
              initialScale={1}
              minScale={1}
              maxScale={4}
              centerOnInit
              wheel={{ step: 0.15 }}
              disabled={addingPin}
            >
              {({ zoomIn, zoomOut, resetTransform }) => (
                <>
                  {/* Floating Zoom Controls */}
                  <div className="absolute bottom-2.5 right-2.5 z-20 flex items-center gap-1 bg-[#111827]/90 backdrop-blur-md border border-[#1f2d42] p-1 rounded-xl shadow-lg">
                    <button
                      onClick={() => zoomIn()}
                      className="p-1.5 rounded-lg hover:bg-[#1a2436] text-slate-200"
                      title="Perbesar"
                    >
                      <ZoomIn className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => zoomOut()}
                      className="p-1.5 rounded-lg hover:bg-[#1a2436] text-slate-200"
                      title="Perkecil"
                    >
                      <ZoomOut className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => resetTransform()}
                      className="p-1.5 rounded-lg hover:bg-[#1a2436] text-slate-200"
                      title="Reset Posisi"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>
                  </div>

                  <TransformComponent
                    wrapperStyle={{ width: '100%', height: '100%' }}
                    contentStyle={{ width: '100%', height: '100%' }}
                  >
                    <div className="relative w-full h-full">
                      {mapImgUrl && mapDisplayMode === 'img' && !imgFailed && (
                        <img
                          src={mapImgUrl}
                          alt="Peta Hyland Point"
                          onError={() => setImgFailed(true)}
                          className="absolute inset-0 w-full h-full object-cover opacity-90 pointer-events-none"
                        />
                      )}

                      <svg
                        viewBox="0 0 800 500"
                        onClick={handleSvgClick}
                        className={`relative z-10 w-full h-full select-none ${
                          addingPin ? 'cursor-crosshair' : 'cursor-grab active:cursor-grabbing'
                        }`}
                      >
                        <g style={{ opacity: showCustomImg ? 0 : 1 }}>
                          <defs>
                            <pattern id="gridPattern" width="40" height="40" patternUnits="userSpaceOnUse">
                              <path
                                d="M 40 0 L 0 0 0 40"
                                fill="none"
                                stroke="#1e293b"
                                strokeWidth="0.6"
                                strokeOpacity="0.45"
                              />
                            </pattern>
                          </defs>
                          <rect width="800" height="500" fill="url(#gridPattern)" />
                          <polygon points="20,25 255,25 265,245 20,255" fill="#06b6d4" fillOpacity="0.11" stroke="#06b6d4" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="5 3" />
                          <text x="40" y="52" fill="#22d3ee" fontSize="13" fontWeight="800" opacity="0.85" letterSpacing="1.5">WESTVILLE</text>
                          <polygon points="265,25 535,25 525,220 275,235" fill="#10b981" fillOpacity="0.12" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="5 3" />
                          <text x="345" y="52" fill="#34d399" fontSize="13" fontWeight="800" opacity="0.85" letterSpacing="1.5">NORTHTOWN</text>
                          <polygon points="545,25 780,25 780,225 535,220" fill="#f43f5e" fillOpacity="0.10" stroke="#f43f5e" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="5 3" />
                          <text x="645" y="52" fill="#fb7185" fontSize="13" fontWeight="800" opacity="0.85" letterSpacing="1.5">SUBURBIA</text>
                          <polygon points="20,270 265,260 275,475 20,475" fill="#a855f7" fillOpacity="0.11" stroke="#a855f7" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="5 3" />
                          <text x="40" y="458" fill="#c084fc" fontSize="13" fontWeight="800" opacity="0.85" letterSpacing="1.5">DOCKS</text>
                          <polygon points="285,250 525,235 535,475 285,475" fill="#f59e0b" fillOpacity="0.10" stroke="#f59e0b" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="5 3" />
                          <text x="360" y="458" fill="#fbbf24" fontSize="13" fontWeight="800" opacity="0.85" letterSpacing="1.5">DOWNTOWN</text>
                          <polygon points="545,235 780,240 780,475 545,475" fill="#eab308" fillOpacity="0.11" stroke="#eab308" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="5 3" />
                          <text x="675" y="458" fill="#fde047" fontSize="13" fontWeight="800" opacity="0.85" letterSpacing="1.5">UPTOWN</text>
                          <path d="M 15,262 Q 160,250 275,245 T 535,228 T 785,232" fill="none" stroke="#0284c7" strokeWidth="14" strokeOpacity="0.35" strokeLinecap="round" />
                          <path d="M 15,262 Q 160,250 275,245 T 535,228 T 785,232" fill="none" stroke="#38bdf8" strokeWidth="2" strokeOpacity="0.4" strokeDasharray="8 6" />
                          <path d="M 140,25 L 140,475 M 405,25 L 405,475 M 655,25 L 655,475" fill="none" stroke="#475569" strokeWidth="3.5" strokeOpacity="0.5" />
                          <path d="M 20,135 L 780,135 M 20,360 L 780,360" fill="none" stroke="#475569" strokeWidth="3.5" strokeOpacity="0.5" />
                          <rect x="131" y="244" width="18" height="22" rx="3" fill="#334155" stroke="#94a3b8" strokeWidth="1" />
                          <rect x="396" y="229" width="18" height="22" rx="3" fill="#334155" stroke="#94a3b8" strokeWidth="1" />
                          <rect x="646" y="220" width="18" height="22" rx="3" fill="#334155" stroke="#94a3b8" strokeWidth="1" />
                        </g>

                        {/* Pins */}
                        <g>
                          {visible.map((m) => {
                            const active = m.id === selectedLoc.id;
                            const col = COLOR_MAP[m.cat] || '#10b981';
                            return (
                              <g
                                key={m.id}
                                className={`map-pin ${active ? 'map-pin-active' : ''}`}
                                onClick={(e) => {
                                  if (addingPin) return;
                                  e.stopPropagation();
                                  setSelectedMapLocId(m.id);
                                }}
                              >
                                <circle
                                  cx={m.x}
                                  cy={m.y}
                                  r={active ? 15 : 12}
                                  fill="#090d16"
                                  stroke={col}
                                  strokeWidth={active ? 3 : 2}
                                />
                                <text x={m.x} y={m.y + 4} textAnchor="middle" fontSize="11">
                                  {m.icon}
                                </text>
                                <title>
                                  {m.name} ({m.district})
                                </title>
                              </g>
                            );
                          })}

                          {/* Draft Pin Marker */}
                          {draftCoord && (
                            <g>
                              <circle
                                cx={draftCoord.x}
                                cy={draftCoord.y}
                                r={14}
                                fill="#f43f5e"
                                fillOpacity="0.3"
                                stroke="#f43f5e"
                                strokeWidth="2.5"
                              />
                              <text x={draftCoord.x} y={draftCoord.y + 4} textAnchor="middle" fontSize="12">
                                {pinIcon}
                              </text>
                            </g>
                          )}
                        </g>
                      </svg>
                    </div>
                  </TransformComponent>
                </>
              )}
            </TransformWrapper>
          </div>

          <div className="flex flex-wrap items-center gap-3 mt-3 px-1 text-[11px] text-slate-400">
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-400" /> Properti</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-cyan-400" /> Toko & Supplier</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-amber-400" /> Cuci Uang</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-purple-400" /> Zona Dealer</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-rose-500" /> Pin Kustom</span>
          </div>
        </div>

        {/* Right Panel: Draft Custom Pin Form OR Selected Location Infobox */}
        <div className="lg:col-span-4 bg-[#111827] border border-[#1f2d42] rounded-2xl p-5">
          {draftCoord ? (
            <div className="space-y-3.5 animate-fade">
              <div className="flex items-center justify-between pb-2.5 border-b border-[#1f2d42]">
                <h3 className="text-sm font-extrabold text-rose-300">📌 Simpan Pin Pribadi</h3>
                <span className="font-mono text-[10px] text-slate-400">
                  ({draftCoord.x}, {draftCoord.y})
                </span>
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-400 block mb-1">Ikon Pin</label>
                <div className="flex flex-wrap gap-1.5">
                  {PIN_ICONS.map((ic) => (
                    <button
                      key={ic}
                      onClick={() => setPinIcon(ic)}
                      className={`w-8 h-8 rounded-lg border text-sm flex items-center justify-center transition ${
                        pinIcon === ic
                          ? 'bg-rose-500/25 border-rose-400'
                          : 'bg-[#090d16] border-[#1f2d42] hover:border-slate-500'
                      }`}
                    >
                      {ic}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-400 block mb-1">Nama Lokasi</label>
                <input
                  type="text"
                  value={pinName}
                  onChange={(e) => setPinName(e.target.value)}
                  placeholder="Contoh: Dead Drop Albert / Spot Polisi"
                  autoFocus
                  className="w-full bg-[#090d16] border border-[#1f2d42] rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-rose-400"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-400 block mb-1">Distrik</label>
                <select
                  value={pinDistrict}
                  onChange={(e) => setPinDistrict(e.target.value)}
                  className="w-full bg-[#090d16] border border-[#1f2d42] rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-rose-400"
                >
                  {DISTRICTS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-400 block mb-1">Catatan</label>
                <textarea
                  rows={3}
                  value={pinNote}
                  onChange={(e) => setPinNote(e.target.value)}
                  placeholder="Catatan tambahan (misal: belok kiri belakang tong sampah)..."
                  className="w-full bg-[#090d16] border border-[#1f2d42] rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-rose-400"
                />
              </div>

              <div className="flex gap-2 pt-1">
                <button
                  onClick={() => setDraftCoord(null)}
                  className="flex-1 py-2 rounded-xl bg-[#1a2436] text-slate-300 text-xs font-semibold"
                >
                  Batal
                </button>
                <button
                  onClick={handleSaveCustomPin}
                  disabled={!pinName.trim()}
                  className="flex-1 py-2 rounded-xl bg-rose-500 hover:bg-rose-400 disabled:opacity-40 text-white text-xs font-extrabold"
                >
                  Simpan Pin
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-start gap-2.5 pb-3 border-b border-[#1f2d42]">
                <span className="text-2xl">{selectedLoc.icon}</span>
                <div className="min-w-0">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                    {selectedLoc.cat} • {selectedLoc.district}
                  </span>
                  <h3 className="text-base font-extrabold text-slate-100 leading-tight">
                    {selectedLoc.name}
                  </h3>
                </div>
              </div>
              <div className="bg-[#090d16] border border-[#1f2d42] rounded-xl p-3 text-xs flex justify-between items-center">
                <span className="text-slate-400">Harga / Jam Buka</span>
                <span className="font-mono font-bold text-amber-400">{selectedLoc.price}</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{selectedLoc.desc}</p>
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-xs text-slate-200 leading-relaxed">
                <div className="font-bold text-emerald-400 mb-1">💡 Tips Strategis:</div>
                {selectedLoc.tip}
              </div>

              {selectedLoc.cat === 'Zona Dealer' && (
                <button
                  onClick={() => setActiveTab('dealers')}
                  className="w-full py-2 rounded-xl bg-purple-500/15 hover:bg-purple-500/25 border border-purple-500/35 text-purple-300 text-xs font-bold transition flex items-center justify-center gap-1.5"
                >
                  <Handshake className="w-4 h-4" /> Lihat Pembagian Dealer →
                </button>
              )}

              {selectedLoc.isCustom && (
                <button
                  onClick={() => deleteCustomMapPin(selectedLoc.id)}
                  className="w-full py-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-400 text-xs font-bold transition flex items-center justify-center gap-1.5"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Hapus Pin Kustom Ini
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
