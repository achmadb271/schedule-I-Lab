import { useState, type MouseEvent } from 'react';
import { TransformComponent, TransformWrapper } from 'react-zoom-pan-pinch';
import {
  Handshake,
  Map as MapIcon,
  MapPinPlus,
  RotateCcw,
  Skull,
  Trash2,
  X,
  ZoomIn,
  ZoomOut,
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
  const setTerritorySubTab = useAppStore((s) => s.setTerritorySubTab);
  const addCustomMapPin = useAppStore((s) => s.addCustomMapPin);
  const deleteCustomMapPin = useAppStore((s) => s.deleteCustomMapPin);
  const setAssetModalOpen = useAppStore((s) => s.setAssetModalOpen);
  const profile = useActiveProfile();

  const { url: mapImgUrl } = useAssetUrl('hyland-map');
  const [imgFailed, setImgFailed] = useState(false);
  const [showCartelOverlay, setShowCartelOverlay] = useState(true);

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

  const getCartelBadge = (distId: string) => {
    const val = profile.cartelInfluence[distId] ?? 1000;
    return { val, unlocked: val < 300 };
  };

  return (
    <div className="space-y-4 animate-fade">
      {/* Controls Header */}
      <div className="bandar-surface rounded-2xl p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-extrabold text-white flex items-center gap-2">
              <MapIcon className="w-5 h-5 text-emerald-400" /> Peta Interaktif Hyland Point
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              {MAP_LOCATIONS.length} lokasi penting + {profile.customMapPins.length} pin kustom. Pinch-to-zoom di HP atau pilih lokasi cepat.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setShowCartelOverlay((v) => !v)}
              className={`px-3 py-2 rounded-xl text-xs font-bold border transition flex items-center gap-1.5 ${
                showCartelOverlay
                  ? 'bg-rose-500/15 border-rose-500/40 text-rose-300'
                  : 'bg-[#070a0f] border-[#1d293d] text-slate-400'
              }`}
            >
              <Skull className="w-3.5 h-3.5" /> Overlay Cartel
            </button>
            <button
              onClick={() => {
                setAddingPin((v) => !v);
                setDraftCoord(null);
              }}
              className={`px-3 py-2 rounded-xl text-xs font-bold border transition flex items-center gap-1.5 ${
                addingPin
                  ? 'bg-rose-500 text-white border-rose-500'
                  : 'bg-rose-500/15 hover:bg-rose-500/25 border-rose-500/35 text-rose-300'
              }`}
            >
              {addingPin ? <X className="w-3.5 h-3.5" /> : <MapPinPlus className="w-3.5 h-3.5" />}
              {addingPin ? 'Batal Pin' : 'Tambah Pin'}
            </button>
            <div className="flex items-center bg-[#070a0f] border border-[#1d293d] p-1 rounded-xl">
              <button
                onClick={() => setMapDisplayMode('svg')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                  mapDisplayMode === 'svg' ? 'accent-pill-active' : 'text-slate-400 hover:text-white'
                }`}
              >
                Vektor
              </button>
              <button
                onClick={() => {
                  setImgFailed(false);
                  setMapDisplayMode('img');
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                  mapDisplayMode === 'img' ? 'accent-pill-active' : 'text-slate-400 hover:text-white'
                }`}
              >
                Screenshot
              </button>
            </div>
          </div>
        </div>

        {addingPin && (
          <div className="px-3.5 py-2.5 rounded-xl bg-rose-500/15 border border-rose-500/40 text-xs sm:text-sm text-rose-200 font-semibold">
            📍 Tap langsung di titik mana saja pada peta untuk menaruh pin pribadimu (Dead Drop / Spot Polisi / Rute).
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {MAP_CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setMapFilter(c)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition border ${
                  mapFilter === c
                    ? 'accent-pill-active'
                    : 'bg-[#070a0f] text-slate-300 border-[#1d293d] hover:border-slate-500'
                }`}
              >
                {c === 'Pin Kustom' ? `${c} (${profile.customMapPins.length})` : c}
              </button>
            ))}
          </div>

          {/* Quick-Jump Dropdown */}
          <select
            value={selectedLoc.id}
            onChange={(e) => setSelectedMapLocId(e.target.value)}
            className="bg-[#070a0f] border border-[#26354d] rounded-xl px-3 py-2 text-xs font-bold text-slate-200 focus:outline-none focus:border-emerald-400"
          >
            {visible.map((m) => (
              <option key={m.id} value={m.id}>
                {m.icon} {m.name} ({m.district})
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Zoomable Map Canvas */}
        <div className="lg:col-span-8 bandar-surface rounded-2xl p-3 sm:p-4 overflow-hidden">
          <div className="relative w-full aspect-[16/10] bg-[#06090f] rounded-xl border border-[#1d293d] overflow-hidden">
            {mapDisplayMode === 'img' && !showCustomImg && (
              <div className="absolute top-2.5 left-2.5 z-20 px-3 py-1.5 rounded-lg bg-[#070a0f]/95 border border-amber-500/40 text-xs text-amber-300 flex items-center gap-2">
                <span>Gambar <code className="font-mono">hyland-map</code> belum diupload.</span>
                <button
                  onClick={() => setAssetModalOpen(true)}
                  className="underline font-bold text-cyan-300"
                >
                  Upload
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
                  <div className="absolute bottom-2.5 right-2.5 z-20 flex items-center gap-1 bg-[#0e1420]/95 backdrop-blur-md border border-[#26354d] p-1 rounded-xl shadow-lg">
                    <button onClick={() => zoomIn()} className="p-2 rounded-lg hover:bg-[#1a263b] text-slate-100" title="Perbesar">
                      <ZoomIn className="w-4 h-4" />
                    </button>
                    <button onClick={() => zoomOut()} className="p-2 rounded-lg hover:bg-[#1a263b] text-slate-100" title="Perkecil">
                      <ZoomOut className="w-4 h-4" />
                    </button>
                    <button onClick={() => resetTransform()} className="p-2 rounded-lg hover:bg-[#1a263b] text-slate-100" title="Reset">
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
                            <pattern id="gridPatternV3" width="32" height="32" patternUnits="userSpaceOnUse">
                              <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#1e293b" strokeWidth="0.6" strokeOpacity="0.45" />
                            </pattern>
                          </defs>
                          <rect width="800" height="500" fill="url(#gridPatternV3)" />

                          {/* 6 Districts */}
                          <polygon points="18,22 256,22 266,245 18,255" fill="#06b6d4" fillOpacity="0.11" stroke="#06b6d4" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="5 3" />
                          <text x="34" y="48" fill="#22d3ee" fontSize="13" fontWeight="800" letterSpacing="1.5">WESTVILLE</text>

                          <polygon points="266,22 536,22 526,220 276,235" fill="#10b981" fillOpacity="0.12" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="5 3" />
                          <text x="342" y="48" fill="#34d399" fontSize="13" fontWeight="800" letterSpacing="1.5">NORTHTOWN</text>

                          <polygon points="546,22 782,22 782,225 536,220" fill="#f43f5e" fillOpacity="0.10" stroke="#f43f5e" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="5 3" />
                          <text x="646" y="48" fill="#fb7185" fontSize="13" fontWeight="800" letterSpacing="1.5">SUBURBIA</text>

                          <polygon points="18,270 266,260 276,478 18,478" fill="#a855f7" fillOpacity="0.11" stroke="#a855f7" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="5 3" />
                          <text x="34" y="464" fill="#c084fc" fontSize="13" fontWeight="800" letterSpacing="1.5">DOCKS</text>

                          <polygon points="284,250 526,235 536,478 284,478" fill="#f59e0b" fillOpacity="0.10" stroke="#f59e0b" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="5 3" />
                          <text x="358" y="464" fill="#fbbf24" fontSize="13" fontWeight="800" letterSpacing="1.5">DOWNTOWN</text>

                          <polygon points="546,235 782,240 782,478 546,478" fill="#eab308" fillOpacity="0.11" stroke="#eab308" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="5 3" />
                          <text x="676" y="464" fill="#fde047" fontSize="13" fontWeight="800" letterSpacing="1.5">UPTOWN</text>

                          {/* Main Canal / River */}
                          <path d="M 12,262 Q 160,250 275,245 T 535,228 T 788,232" fill="none" stroke="#0284c7" strokeWidth="16" strokeOpacity="0.35" strokeLinecap="round" />
                          <path d="M 12,262 Q 160,250 275,245 T 535,228 T 788,232" fill="none" stroke="#38bdf8" strokeWidth="2" strokeOpacity="0.45" strokeDasharray="8 6" />
                          <text x="200" y="254" fill="#7dd3fc" fontSize="9" fontWeight="700" opacity="0.7" letterSpacing="2">HYLAND CANAL</text>

                          {/* Main Roads & Bridges */}
                          <path d="M 140,22 L 140,478 M 405,22 L 405,478 M 655,22 L 655,478" fill="none" stroke="#475569" strokeWidth="4" strokeOpacity="0.5" />
                          <path d="M 18,135 L 782,135 M 18,360 L 782,360" fill="none" stroke="#475569" strokeWidth="4" strokeOpacity="0.5" />
                          <rect x="130" y="244" width="20" height="24" rx="4" fill="#334155" stroke="#94a3b8" strokeWidth="1.2" />
                          <rect x="395" y="229" width="20" height="24" rx="4" fill="#334155" stroke="#94a3b8" strokeWidth="1.2" />
                          <rect x="645" y="218" width="20" height="24" rx="4" fill="#334155" stroke="#94a3b8" strokeWidth="1.2" />

                          {/* Cartel Influence Badges per District */}
                          {showCartelOverlay &&
                            (
                              [
                                { id: 'westville', x: 34, y: 66 },
                                { id: 'suburbia', x: 646, y: 66 },
                                { id: 'docks', x: 34, y: 444 },
                                { id: 'downtown', x: 358, y: 444 },
                                { id: 'uptown', x: 676, y: 444 },
                              ] as const
                            ).map((d) => {
                              const st = getCartelBadge(d.id);
                              return (
                                <g key={d.id}>
                                  <rect
                                    x={d.x - 2}
                                    y={d.y - 11}
                                    width="86"
                                    height="16"
                                    rx="5"
                                    fill={st.unlocked ? '#064e3b' : '#4c0519'}
                                    stroke={st.unlocked ? '#34d399' : '#fb7185'}
                                    strokeWidth="1"
                                  />
                                  <text
                                    x={d.x + 41}
                                    y={d.y}
                                    textAnchor="middle"
                                    fontSize="9"
                                    fontWeight="800"
                                    fill={st.unlocked ? '#6ee7b7' : '#fda4af'}
                                  >
                                    {st.unlocked ? `✓ BEBAS (${st.val})` : `☠ BENZIES ${st.val}`}
                                  </text>
                                </g>
                              );
                            })}
                        </g>

                        {/* Location Pins */}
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
                                  r={active ? 16 : 13}
                                  fill="#070a0f"
                                  stroke={col}
                                  strokeWidth={active ? 3.2 : 2.2}
                                />
                                <text x={m.x} y={m.y + 4.5} textAnchor="middle" fontSize="12">
                                  {m.icon}
                                </text>
                                <title>{m.name} ({m.district})</title>
                              </g>
                            );
                          })}

                          {draftCoord && (
                            <g>
                              <circle cx={draftCoord.x} cy={draftCoord.y} r={15} fill="#f43f5e" fillOpacity="0.3" stroke="#f43f5e" strokeWidth="2.5" />
                              <text x={draftCoord.x} y={draftCoord.y + 4.5} textAnchor="middle" fontSize="12">{pinIcon}</text>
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

          <div className="flex flex-wrap items-center gap-3.5 mt-3 px-1 text-xs text-slate-300">
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-400" /> Properti</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-cyan-400" /> Toko & Supplier</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-amber-400" /> Cuci Uang</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-purple-400" /> Dealer</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-rose-500" /> Pin Kustom</span>
          </div>
        </div>

        {/* Right Infobox / Draft Custom Pin */}
        <div className="lg:col-span-4 bandar-surface rounded-2xl p-5">
          {draftCoord ? (
            <div className="space-y-3.5 animate-fade">
              <div className="flex items-center justify-between pb-2.5 border-b border-[#1d293d]">
                <h3 className="text-base font-extrabold text-rose-300">📌 Simpan Pin Pribadi</h3>
                <span className="font-mono text-xs text-slate-400">({draftCoord.x}, {draftCoord.y})</span>
              </div>
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1.5">Ikon Pin</label>
                <div className="flex flex-wrap gap-1.5">
                  {PIN_ICONS.map((ic) => (
                    <button
                      key={ic}
                      onClick={() => setPinIcon(ic)}
                      className={`w-9 h-9 rounded-xl border text-base flex items-center justify-center transition ${
                        pinIcon === ic
                          ? 'bg-rose-500/25 border-rose-400'
                          : 'bg-[#070a0f] border-[#1d293d] hover:border-slate-500'
                      }`}
                    >
                      {ic}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Nama Lokasi</label>
                <input
                  type="text"
                  value={pinName}
                  onChange={(e) => setPinName(e.target.value)}
                  placeholder="Contoh: Dead Drop / Spot Polisi"
                  autoFocus
                  className="w-full bg-[#070a0f] border border-[#26354d] rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-rose-400"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Distrik</label>
                <select
                  value={pinDistrict}
                  onChange={(e) => setPinDistrict(e.target.value)}
                  className="w-full bg-[#070a0f] border border-[#26354d] rounded-xl px-3.5 py-2.5 text-sm text-white"
                >
                  {DISTRICTS.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Catatan</label>
                <textarea
                  rows={3}
                  value={pinNote}
                  onChange={(e) => setPinNote(e.target.value)}
                  placeholder="Catatan rute / spot..."
                  className="w-full bg-[#070a0f] border border-[#26354d] rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-rose-400"
                />
              </div>
              <div className="flex gap-2 pt-1">
                <button onClick={() => setDraftCoord(null)} className="flex-1 py-2.5 rounded-xl bg-[#131c2c] text-slate-300 text-sm font-bold">
                  Batal
                </button>
                <button
                  onClick={handleSaveCustomPin}
                  disabled={!pinName.trim()}
                  className="flex-1 py-2.5 rounded-xl bg-rose-500 hover:bg-rose-400 disabled:opacity-40 text-white text-sm font-extrabold"
                >
                  Simpan Pin
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-start gap-3 pb-3 border-b border-[#1d293d]">
                <span className="text-3xl">{selectedLoc.icon}</span>
                <div className="min-w-0">
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                    {selectedLoc.cat} • {selectedLoc.district}
                  </span>
                  <h3 className="text-lg font-extrabold text-white leading-tight mt-0.5">
                    {selectedLoc.name}
                  </h3>
                </div>
              </div>
              <div className="bg-[#070a0f] border border-[#1d293d] rounded-xl p-3.5 text-sm flex justify-between items-center">
                <span className="text-slate-400">Harga / Jam</span>
                <span className="font-mono font-extrabold text-amber-400">{selectedLoc.price}</span>
              </div>
              <p className="text-sm text-slate-200 leading-relaxed">{selectedLoc.desc}</p>
              <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-sm text-slate-200 leading-relaxed">
                <div className="font-extrabold text-emerald-400 mb-1">💡 Tips Strategis:</div>
                {selectedLoc.tip}
              </div>

              {selectedLoc.cat === 'Zona Dealer' && (
                <button
                  onClick={() => setTerritorySubTab('dealers')}
                  className="w-full py-2.5 rounded-xl bg-purple-500/15 hover:bg-purple-500/25 border border-purple-500/35 text-purple-200 text-sm font-bold transition flex items-center justify-center gap-1.5"
                >
                  <Handshake className="w-4 h-4" /> Buka Daftar Dealer & NPC →
                </button>
              )}

              {selectedLoc.isCustom && (
                <button
                  onClick={() => deleteCustomMapPin(selectedLoc.id)}
                  className="w-full py-2.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/35 text-rose-300 text-sm font-bold transition flex items-center justify-center gap-1.5"
                >
                  <Trash2 className="w-4 h-4" /> Hapus Pin Kustom
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
