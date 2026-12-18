import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  TransformComponent,
  TransformWrapper,
  type ReactZoomPanPinchRef,
} from 'react-zoom-pan-pinch';
import {
  ArrowRight,
  Compass,
  Image as ImageIcon,
  Layers,
  MapPin,
  MapPinPlus,
  Maximize2,
  ShieldAlert,
  Trash2,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { MAP_LOCATIONS } from '../../data/map';
import { useAssetUrl } from '../../hooks/useAssetUrl';
import { useActiveProfile, useAppStore } from '../../store/useAppStore';
import type { MapCategory, MapLocation } from '../../types';

const MAP_CATEGORIES: ('Semua' | MapCategory)[] = [
  'Semua',
  'Properti',
  'Toko & Supplier',
  'Cuci Uang',
  'Zona Dealer',
  'Special Group',
  'Pin Kustom',
];

const CAT_COLORS: Record<MapCategory, { fill: string; stroke: string; badge: string }> = {
  Properti: { fill: '#d4a853', stroke: '#fff3d1', badge: 'atlas-pill-accent' },
  'Toko & Supplier': { fill: '#58a6d9', stroke: '#e0f2fe', badge: 'atlas-pill-info' },
  'Cuci Uang': { fill: '#30b270', stroke: '#dcfce7', badge: 'atlas-pill-profit' },
  'Zona Dealer': { fill: '#a78bfa', stroke: '#ede9fe', badge: 'atlas-pill-purple' },
  'Special Group': { fill: '#df5360', stroke: '#ffe4e6', badge: 'atlas-pill-danger' },
  'Pin Kustom': { fill: '#f59e0b', stroke: '#fef3c7', badge: 'atlas-pill-accent' },
};

const DISTRICT_ZONES = [
  {
    id: 'westville',
    name: 'WESTVILLE',
    x: 24,
    y: 34,
    w: 222,
    h: 196,
    labelX: 135,
    labelY: 58,
    contested: true,
  },
  {
    id: 'northtown',
    name: 'NORTHTOWN',
    x: 266,
    y: 24,
    w: 294,
    h: 190,
    labelX: 412,
    labelY: 48,
    contested: false,
  },
  {
    id: 'suburbia',
    name: 'SUBURBIA',
    x: 580,
    y: 28,
    w: 216,
    h: 198,
    labelX: 688,
    labelY: 52,
    contested: true,
  },
  {
    id: 'docks',
    name: 'DOCKS',
    x: 24,
    y: 256,
    w: 242,
    h: 200,
    labelX: 144,
    labelY: 282,
    contested: true,
  },
  {
    id: 'downtown',
    name: 'DOWNTOWN',
    x: 286,
    y: 236,
    w: 254,
    h: 220,
    labelX: 412,
    labelY: 260,
    contested: true,
  },
  {
    id: 'uptown',
    name: 'UPTOWN',
    x: 560,
    y: 246,
    w: 236,
    h: 210,
    labelX: 678,
    labelY: 270,
    contested: true,
  },
] as const;

export function PlayMapPage() {
  const profile = useActiveProfile();
  const mapFilter = useAppStore((s) => s.mapFilter);
  const mapDisplayMode = useAppStore((s) => s.mapDisplayMode);
  const selectedMapLocId = useAppStore((s) => s.selectedMapLocId);
  const setMapFilter = useAppStore((s) => s.setMapFilter);
  const setMapDisplayMode = useAppStore((s) => s.setMapDisplayMode);
  const setSelectedMapLocId = useAppStore((s) => s.setSelectedMapLocId);
  const addCustomMapPin = useAppStore((s) => s.addCustomMapPin);
  const deleteCustomMapPin = useAppStore((s) => s.deleteCustomMapPin);
  const openSettings = useAppStore((s) => s.openSettings);

  const { url: customMapUrl } = useAssetUrl('hyland-map');
  const transformRef = useRef<ReactZoomPanPinchRef | null>(null);

  const [showCartelOverlay, setShowCartelOverlay] = useState(false);
  const [addingPinMode, setAddingPinMode] = useState(false);
  const [draftCoord, setDraftCoord] = useState<{ x: number; y: number } | null>(null);
  const [pinName, setPinName] = useState('');
  const [pinCode, setPinCode] = useState('PN');
  const [pinDistrict, setPinDistrict] = useState('Downtown');
  const [pinNote, setPinNote] = useState('');

  const allLocations: MapLocation[] = useMemo(
    () => [...MAP_LOCATIONS, ...profile.customMapPins],
    [profile.customMapPins]
  );

  const visibleLocations = useMemo(() => {
    if (mapFilter === 'Semua') return allLocations;
    return allLocations.filter((loc) => loc.cat === mapFilter);
  }, [allLocations, mapFilter]);

  const selectedLoc =
    allLocations.find((l) => l.id === selectedMapLocId) || allLocations[0];

  const handleSvgClick = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!addingPinMode) return;
    const svg = e.currentTarget;
    const rect = svg.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 820);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 480);
    setDraftCoord({ x: Math.max(20, Math.min(800, x)), y: Math.max(20, Math.min(460, y)) });
  };

  const handleSaveCustomPin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftCoord || !pinName.trim()) return;
    const code = pinCode.trim().toUpperCase().slice(0, 2) || 'PN';
    addCustomMapPin({
      name: pinName.trim(),
      district: pinDistrict,
      x: draftCoord.x,
      y: draftCoord.y,
      price: 'Pin Pribadi',
      shortCode: code,
      desc: pinNote.trim() || 'Lokasi yang ditandai secara manual oleh pemain.',
      tip: 'Pin tersimpan di profil aktif kamu dan ikut diekspor saat backup JSON.',
    });
    setDraftCoord(null);
    setAddingPinMode(false);
    setPinName('');
    setPinCode('PN');
    setPinNote('');
  };

  const handleQuickJump = (locId: string) => {
    const loc = allLocations.find((l) => l.id === locId);
    if (!loc) return;
    setSelectedMapLocId(loc.id);
    if (mapFilter !== 'Semua' && mapFilter !== loc.cat) {
      setMapFilter('Semua');
    }
  };

  return (
    <div className="space-y-4">
      {/* Header + Map Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <h1 className="font-display font-bold text-xl sm:text-2xl atlas-text">
            Peta Interaktif Hyland Point
          </h1>
          <p className="text-xs sm:text-sm atlas-text-2">
            Pin properti, toko, bisnis cuci uang, 6 dealer, 4 grup v0.4.7, overlay Cartel & pin kustom.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Vektor vs Screenshot Toggle */}
          <div className="inline-flex p-1 rounded-xl atlas-elevated">
            <button
              type="button"
              onClick={() => setMapDisplayMode('svg')}
              className={`min-h-[36px] px-3 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition ${
                mapDisplayMode === 'svg'
                  ? 'atlas-btn-accent'
                  : 'atlas-text-2 hover:text-[var(--text-primary)]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>Vektor</span>
            </button>
            <button
              type="button"
              onClick={() => setMapDisplayMode('img')}
              className={`min-h-[36px] px-3 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition ${
                mapDisplayMode === 'img'
                  ? 'atlas-btn-accent'
                  : 'atlas-text-2 hover:text-[var(--text-primary)]'
              }`}
            >
              <ImageIcon className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>Screenshot</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowCartelOverlay((v) => !v)}
            className={`min-h-[42px] px-3 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition ${
              showCartelOverlay
                ? 'atlas-pill-danger'
                : 'atlas-subtle atlas-text-2 hover:text-[var(--text-primary)]'
            }`}
          >
            <ShieldAlert className="w-4 h-4" strokeWidth={1.75} />
            <span>Overlay Cartel</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setAddingPinMode((v) => !v);
              setDraftCoord(null);
            }}
            className={`min-h-[42px] px-3 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition ${
              addingPinMode
                ? 'atlas-btn-accent'
                : 'atlas-subtle atlas-text-2 hover:text-[var(--text-primary)]'
            }`}
          >
            <MapPinPlus className="w-4 h-4" strokeWidth={1.75} />
            <span>{addingPinMode ? 'Batal Pin' : 'Tambah Pin'}</span>
          </button>
        </div>
      </div>

      {/* Category Filter Pills + Quick-Jump Dropdown */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 sm:pb-0">
          {MAP_CATEGORIES.map((cat) => {
            const count =
              cat === 'Semua'
                ? allLocations.length
                : allLocations.filter((l) => l.cat === cat).length;
            const active = mapFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setMapFilter(cat)}
                className={`shrink-0 min-h-[36px] px-3 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition ${
                  active
                    ? 'atlas-btn-accent'
                    : 'atlas-surface atlas-text-2 hover:border-[var(--border-strong)]'
                }`}
              >
                <span>{cat}</span>
                <span className="font-mono text-[10px] opacity-80">({count})</span>
              </button>
            );
          })}
        </div>

        <select
          value={selectedLoc?.id || ''}
          onChange={(e) => handleQuickJump(e.target.value)}
          aria-label="Lompat cepat ke lokasi peta"
          className="min-h-[40px] sm:w-60 px-3 rounded-xl atlas-surface text-xs font-medium atlas-text focus:outline-none focus:border-[var(--accent)] shrink-0"
        >
          {allLocations.map((loc) => (
            <option key={loc.id} value={loc.id}>
              [{loc.shortCode}] {loc.name} — {loc.district}
            </option>
          ))}
        </select>
      </div>

      {/* Add Pin Banner */}
      {addingPinMode && (
        <div className="atlas-callout flex items-center justify-between gap-3">
          <div className="text-xs atlas-text">
            <strong>Mode Tambah Pin Aktif:</strong> Ketuk titik mana saja di atas peta untuk menempatkan pin kustom baru.
          </div>
          <button
            type="button"
            onClick={() => {
              setAddingPinMode(false);
              setDraftCoord(null);
            }}
            className="text-xs font-semibold text-[var(--accent)] shrink-0"
          >
            Batal
          </button>
        </div>
      )}

      {/* Map Canvas + Right Infobox */}
      <div className="grid lg:grid-cols-12 gap-4 items-start">
        {/* Zoomable Map Container */}
        <div className="lg:col-span-8 rounded-2xl atlas-surface overflow-hidden relative">
          {/* Zoom Controls */}
          <div className="absolute top-3 right-3 z-20 flex flex-col gap-1.5">
            <button
              type="button"
              onClick={() => transformRef.current?.zoomIn()}
              className="h-9 w-9 rounded-lg bg-[#131519]/90 border border-[#323744] text-[#f2f0eb] hover:border-[#d4a853] flex items-center justify-center transition"
              title="Perbesar"
              aria-label="Perbesar peta"
            >
              <ZoomIn className="w-4 h-4" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              onClick={() => transformRef.current?.zoomOut()}
              className="h-9 w-9 rounded-lg bg-[#131519]/90 border border-[#323744] text-[#f2f0eb] hover:border-[#d4a853] flex items-center justify-center transition"
              title="Perkecil"
              aria-label="Perkecil peta"
            >
              <ZoomOut className="w-4 h-4" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              onClick={() => transformRef.current?.resetTransform()}
              className="h-9 w-9 rounded-lg bg-[#131519]/90 border border-[#323744] text-[#f2f0eb] hover:border-[#d4a853] flex items-center justify-center transition"
              title="Reset zoom"
              aria-label="Reset posisi peta"
            >
              <Maximize2 className="w-4 h-4" strokeWidth={1.75} />
            </button>
          </div>

          {/* Screenshot mode fallback notice */}
          {mapDisplayMode === 'img' && !customMapUrl && (
            <div className="px-4 py-2.5 bg-[var(--accent-soft)] border-b border-[var(--accent-border)] flex items-center justify-between gap-3 text-xs">
              <span className="atlas-text">
                Belum ada gambar peta custom (<code className="font-mono">hyland-map</code>). Menampilkan peta vektor.
              </span>
              <button
                type="button"
                onClick={() => openSettings('assets')}
                className="font-semibold text-[var(--accent)] hover:underline shrink-0"
              >
                Upload di Pengaturan
              </button>
            </div>
          )}

          <div className="bg-[#0b0e13] select-none">
            <TransformWrapper
              ref={transformRef}
              minScale={0.9}
              maxScale={4}
              initialScale={1}
              centerOnInit
              wheel={{ step: 0.15 }}
            >
              <TransformComponent
                wrapperClass="!w-full !h-full"
                contentClass="!w-full"
              >
                <svg
                  viewBox="0 0 820 480"
                  onClick={handleSvgClick}
                  className={`w-full h-auto block ${addingPinMode ? 'cursor-crosshair' : 'cursor-grab active:cursor-grabbing'}`}
                >
                  {/* Dark Cartographic Canvas Base */}
                  <rect width="820" height="480" fill="#0d1117" />

                  {/* Optional Custom Map Screenshot Backdrop */}
                  {mapDisplayMode === 'img' && customMapUrl ? (
                    <image
                      href={customMapUrl}
                      x="0"
                      y="0"
                      width="820"
                      height="480"
                      preserveAspectRatio="xMidYMid slice"
                      opacity="0.92"
                    />
                  ) : (
                    <>
                      {/* Subtle Cartographic Grid */}
                      <g stroke="#1b222d" strokeWidth="1">
                        {Array.from({ length: 16 }).map((_, i) => (
                          <line key={`v-${i}`} x1={(i + 1) * 50} y1="0" x2={(i + 1) * 50} y2="480" />
                        ))}
                        {Array.from({ length: 9 }).map((_, i) => (
                          <line key={`h-${i}`} x1="0" y1={(i + 1) * 50} x2="820" y2={(i + 1) * 50} />
                        ))}
                      </g>

                      {/* River / Canal Waterway */}
                      <path
                        d="M 262 0 C 266 130, 272 215, 278 300 C 284 375, 265 425, 250 480"
                        fill="none"
                        stroke="#14293d"
                        strokeWidth="26"
                        strokeLinecap="round"
                      />
                      <path
                        d="M 0 236 C 190 230, 380 228, 560 236 C 675 240, 750 234, 820 232"
                        fill="none"
                        stroke="#1e2632"
                        strokeWidth="12"
                      />
                      {/* Vertical Arterial Road */}
                      <path
                        d="M 556 0 L 556 480"
                        fill="none"
                        stroke="#1e2632"
                        strokeWidth="10"
                      />

                      {/* 6 District Zones */}
                      {DISTRICT_ZONES.map((z) => {
                        const inf = profile.cartelInfluence[z.id] ?? 1000;
                        const unlocked = !z.contested || inf < 300;
                        const fill =
                          showCartelOverlay && z.contested
                            ? unlocked
                              ? 'rgba(48, 178, 112, 0.14)'
                              : 'rgba(223, 83, 96, 0.16)'
                            : 'rgba(26, 31, 41, 0.52)';
                        const stroke =
                          showCartelOverlay && z.contested
                            ? unlocked
                              ? '#30b270'
                              : '#df5360'
                            : '#2a3240';

                        return (
                          <g key={z.id}>
                            <rect
                              x={z.x}
                              y={z.y}
                              width={z.w}
                              height={z.h}
                              rx="14"
                              fill={fill}
                              stroke={stroke}
                              strokeWidth={showCartelOverlay && z.contested ? '1.8' : '1.2'}
                              strokeDasharray={showCartelOverlay && z.contested ? 'none' : '5 5'}
                            />
                            <text
                              x={z.labelX}
                              y={z.labelY}
                              textAnchor="middle"
                              fill="#8a94a6"
                              fontSize="11"
                              fontWeight="700"
                              letterSpacing="2"
                              fontFamily="Space Grotesk, sans-serif"
                            >
                              {z.name}
                            </text>
                            {showCartelOverlay && z.contested && (
                              <g transform={`translate(${z.labelX}, ${z.labelY + 18})`}>
                                <rect
                                  x="-44"
                                  y="-10"
                                  width="88"
                                  height="18"
                                  rx="6"
                                  fill={unlocked ? '#10291e' : '#2e1419'}
                                  stroke={unlocked ? '#30b270' : '#df5360'}
                                  strokeWidth="1"
                                />
                                <text
                                  x="0"
                                  y="3"
                                  textAnchor="middle"
                                  fill={unlocked ? '#5eead4' : '#fda4af'}
                                  fontSize="9.5"
                                  fontWeight="700"
                                  fontFamily="JetBrains Mono, monospace"
                                >
                                  {unlocked ? `BEBAS (${inf})` : `BENZIES ${inf}`}
                                </text>
                              </g>
                            )}
                          </g>
                        );
                      })}

                      {/* Compass Mark */}
                      <g transform="translate(784, 444)" opacity="0.65">
                        <circle r="14" fill="#131519" stroke="#323744" strokeWidth="1" />
                        <text
                          y="4"
                          textAnchor="middle"
                          fill="#d4a853"
                          fontSize="10"
                          fontWeight="700"
                          fontFamily="JetBrains Mono, monospace"
                        >
                          N
                        </text>
                      </g>
                    </>
                  )}

                  {/* Draft Custom Pin Marker */}
                  {draftCoord && (
                    <g transform={`translate(${draftCoord.x}, ${draftCoord.y})`}>
                      <circle r="14" fill="rgba(212,168,83,0.28)" stroke="#d4a853" strokeWidth="2" />
                      <circle r="5" fill="#d4a853" />
                    </g>
                  )}

                  {/* Location Pins (Zero Emoji — Clean Monogram shortCode Badges) */}
                  {visibleLocations.map((loc) => {
                    const active = selectedLoc?.id === loc.id;
                    const palette = CAT_COLORS[loc.cat];
                    return (
                      <g
                        key={loc.id}
                        transform={`translate(${loc.x}, ${loc.y})`}
                        onClick={(e) => {
                          if (addingPinMode) return;
                          e.stopPropagation();
                          setSelectedMapLocId(loc.id);
                        }}
                        className={`map-pin ${active ? 'map-pin-active' : ''}`}
                      >
                        {active && (
                          <circle
                            r="17"
                            fill="none"
                            stroke="#d4a853"
                            strokeWidth="2.2"
                            strokeDasharray="3 2"
                          />
                        )}
                        <circle
                          r="11.5"
                          fill={palette.fill}
                          stroke={active ? '#ffffff' : '#0c0d0f'}
                          strokeWidth={active ? '2.2' : '1.6'}
                        />
                        <text
                          y="3.5"
                          textAnchor="middle"
                          fill="#0c0d0f"
                          fontSize="8.5"
                          fontWeight="800"
                          fontFamily="JetBrains Mono, monospace"
                        >
                          {loc.shortCode}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </TransformComponent>
            </TransformWrapper>
          </div>
        </div>

        {/* Right Side Panel: Add Pin Form OR Location Infobox */}
        <aside className="lg:col-span-4 space-y-3">
          {draftCoord ? (
            <form
              onSubmit={handleSaveCustomPin}
              className="p-4 rounded-2xl atlas-surface border-[var(--accent-border)] space-y-3"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-display font-bold text-base atlas-text flex items-center gap-2">
                  <MapPinPlus className="w-4 h-4 text-[var(--accent)]" strokeWidth={1.75} />
                  <span>Simpan Pin Kustom</span>
                </h2>
                <button
                  type="button"
                  onClick={() => setDraftCoord(null)}
                  className="h-7 w-7 rounded-lg atlas-subtle flex items-center justify-center atlas-muted"
                  aria-label="Tutup form pin"
                >
                  <X className="w-4 h-4" strokeWidth={1.75} />
                </button>
              </div>

              <div className="text-xs font-mono atlas-muted">
                Koordinat: X {draftCoord.x}, Y {draftCoord.y}
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold atlas-text-2 block">Nama Lokasi</label>
                <input
                  type="text"
                  required
                  value={pinName}
                  onChange={(e) => setPinName(e.target.value)}
                  placeholder="cth. Spot Grafiti Gang Utara"
                  className="w-full min-h-[42px] px-3 rounded-xl atlas-subtle text-sm atlas-text focus:outline-none focus:border-[var(--accent)]"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="space-y-1">
                  <label className="text-xs font-semibold atlas-text-2 block">Kode 2 Huruf</label>
                  <input
                    type="text"
                    maxLength={2}
                    value={pinCode}
                    onChange={(e) => setPinCode(e.target.value.toUpperCase())}
                    className="w-full min-h-[42px] px-3 rounded-xl atlas-subtle font-mono text-sm uppercase atlas-text focus:outline-none focus:border-[var(--accent)]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold atlas-text-2 block">Distrik</label>
                  <select
                    value={pinDistrict}
                    onChange={(e) => setPinDistrict(e.target.value)}
                    className="w-full min-h-[42px] px-3 rounded-xl atlas-subtle text-sm atlas-text focus:outline-none focus:border-[var(--accent)]"
                  >
                    {['Northtown', 'Westville', 'Downtown', 'Docks', 'Suburbia', 'Uptown'].map(
                      (d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      )
                    )}
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold atlas-text-2 block">Catatan</label>
                <textarea
                  rows={2}
                  value={pinNote}
                  onChange={(e) => setPinNote(e.target.value)}
                  placeholder="Dead drop, jalur kabur, atau lokasi NPC..."
                  className="w-full p-2.5 rounded-xl atlas-subtle text-sm atlas-text focus:outline-none focus:border-[var(--accent)]"
                />
              </div>

              <button
                type="submit"
                className="w-full min-h-[42px] rounded-xl atlas-btn-accent text-xs font-semibold transition"
              >
                Simpan Pin ke Peta
              </button>
            </form>
          ) : selectedLoc ? (
            <div className="p-4 rounded-2xl atlas-surface space-y-3.5">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-10 h-10 rounded-xl atlas-elevated font-mono font-bold text-sm flex items-center justify-center text-[var(--accent)] shrink-0">
                    {selectedLoc.shortCode}
                  </span>
                  <div className="min-w-0">
                    <h2 className="font-display font-bold text-base atlas-text leading-snug">
                      {selectedLoc.name}
                    </h2>
                    <div className="flex items-center gap-1.5 flex-wrap mt-1">
                      <span
                        className={`px-2 py-0.5 rounded-md text-[10px] font-semibold ${
                          CAT_COLORS[selectedLoc.cat].badge
                        }`}
                      >
                        {selectedLoc.cat}
                      </span>
                      <span className="text-xs atlas-muted inline-flex items-center gap-1">
                        <MapPin className="w-3 h-3" strokeWidth={1.75} />
                        {selectedLoc.district}
                      </span>
                    </div>
                  </div>
                </div>

                {selectedLoc.isCustom && (
                  <button
                    type="button"
                    onClick={() => deleteCustomMapPin(selectedLoc.id)}
                    className="h-9 w-9 rounded-lg atlas-subtle atlas-muted hover:text-[var(--danger)] hover:border-[var(--danger-border)] flex items-center justify-center shrink-0 transition"
                    title="Hapus pin kustom"
                    aria-label="Hapus pin kustom"
                  >
                    <Trash2 className="w-4 h-4" strokeWidth={1.75} />
                  </button>
                )}
              </div>

              <div className="px-3 py-2 rounded-xl atlas-subtle flex items-center justify-between text-xs">
                <span className="atlas-muted">Info / Harga / Jam</span>
                <span className="font-mono font-semibold atlas-text">{selectedLoc.price}</span>
              </div>

              <p className="text-sm atlas-text-2 leading-relaxed">{selectedLoc.desc}</p>

              <div className="atlas-callout space-y-1">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                  Tips Taktis
                </div>
                <p className="text-xs atlas-text-2 leading-relaxed">{selectedLoc.tip}</p>
              </div>

              {selectedLoc.atlasTo && (
                <Link
                  to={selectedLoc.atlasTo}
                  className="w-full min-h-[42px] px-4 rounded-xl atlas-btn-accent text-xs font-semibold inline-flex items-center justify-center gap-2 transition"
                >
                  <span>Baca di Atlas</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                </Link>
              )}
            </div>
          ) : null}

          {/* Compact Legend */}
          <div className="p-3.5 rounded-2xl atlas-surface space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider atlas-muted">
              <Compass className="w-3.5 h-3.5 text-[var(--accent)]" strokeWidth={1.75} />
              <span>Legenda Warna Pin</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {(Object.keys(CAT_COLORS) as MapCategory[]).map((cat) => (
                <div key={cat} className="flex items-center gap-2 atlas-text-2">
                  <span
                    className="w-3 h-3 rounded-full shrink-0"
                    style={{ backgroundColor: CAT_COLORS[cat].fill }}
                  />
                  <span className="truncate">{cat}</span>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
