import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { DEFAULT_ASSET_CONFIG } from '../lib/assetDb';
import type {
  AccentThemeId,
  AssetConfig,
  BusinessSubTabId,
  DailyRoutineState,
  FactoryPlan,
  LabSubTabId,
  MapCategory,
  MapLocation,
  NavTabId,
  Recipe,
  SaveProfile,
  TerritorySubTabId,
  WikiSubTabId,
} from '../types';

export interface WikiModalPayload {
  kind: 'product' | 'ingredient' | 'generic';
  idOrSlug: string;
  categoryLabel?: string;
}

export interface ToastState {
  id: number;
  msg: string;
  type?: 'success' | 'info' | 'warning';
}

export function createDefaultDailyRoutine(): DailyRoutineState {
  return {
    dayNumber: 1,
    atmWeeklyDeposited: 0,
    laundered: {},
    dealerRestocked: {},
    dealerNotes: {},
    suppliersPaid: {},
    lateNightDone: false,
  };
}

export function createDefaultFactoryPlan(): FactoryPlan {
  return {
    propertyId: 'bungalow',
    pots: 8,
    dryingRacks: 2,
    mushroomBeds: 0,
    chemStations: 2,
    labOvens: 2,
    cauldrons: 0,
    mixingStations: 2,
    packStations: 1,
    brickPresses: 1,
    trashCans: 2,
    handlerRoutes: 4,
    estimatedDailyUnits: 80,
    estimatedProfitPerUnit: 110,
  };
}

export function createDefaultCartelInfluence(): Record<string, number> {
  return {
    westville: 1000,
    downtown: 1000,
    docks: 1000,
    suburbia: 1000,
    uptown: 1000,
  };
}

export function createDefaultProfile(name = 'Save Utama (Solo)'): SaveProfile {
  return {
    id: `prof-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    name,
    createdAt: Date.now(),
    currentRankId: 'kingpin',
    pinnedRecipeIds: ['c2', 'c8', 'c18'],
    savedRecipes: [],
    dealerState: { unlocked: {}, assigned: {} },
    cartelInfluence: createDefaultCartelInfluence(),
    roadmapDone: {},
    customMapPins: [],
    dailyRoutine: createDefaultDailyRoutine(),
    factoryPlan: createDefaultFactoryPlan(),
  };
}

interface AppStore {
  profiles: SaveProfile[];
  activeProfileId: string;

  // Theme
  accentTheme: AccentThemeId;

  // 5-Pillar Navigation & Sub-tabs
  activeTab: NavTabId;
  labSubTab: LabSubTabId;
  territorySubTab: TerritorySubTabId;
  businessSubTab: BusinessSubTabId;
  wikiSubTab: WikiSubTabId;
  wikiSearch: string;
  mapFilter: 'Semua' | MapCategory;
  mapDisplayMode: 'svg' | 'img';
  selectedMapLocId: string;
  recipeFilter: string;
  npcSearch: string;

  // Lab Racik state
  selectedBaseId: string;
  mixSequence: string[];
  labCalcMode: 'unit' | 'batch';
  filterLabByRank: boolean;
  customProdCosts: Record<string, number>;
  packagingCost: number;
  packKey: 'none' | 'baggie' | 'jar' | 'brick';
  markupMult: number;
  curfewOn: boolean;
  solverTargetEffects: string[];
  solverNpcLabel: string | null;

  // Grow simulator
  growSim: {
    pot: 'plastic' | 'moisture' | 'air';
    light: 'halogen' | 'led' | 'full';
    soil: 'normal' | 'long' | 'extralong';
    pgr: boolean;
    speed: boolean;
    fert: boolean;
    rack: boolean;
  };

  // Assets
  assetConfig: AssetConfig;
  assetVersion: number;

  // Ephemeral Modals & Toast
  commandPaletteOpen: boolean;
  assetModalOpen: boolean;
  profileModalOpen: boolean;
  wikiModal: WikiModalPayload | null;
  toast: ToastState | null;

  // Actions — Navigation & Theme
  setAccentTheme: (t: AccentThemeId) => void;
  setActiveTab: (tab: NavTabId) => void;
  setLabSubTab: (sub: LabSubTabId) => void;
  setTerritorySubTab: (sub: TerritorySubTabId) => void;
  setBusinessSubTab: (sub: BusinessSubTabId) => void;
  setWikiSubTab: (sub: WikiSubTabId) => void;
  setWikiSearch: (q: string) => void;
  setMapFilter: (cat: 'Semua' | MapCategory) => void;
  setMapDisplayMode: (mode: 'svg' | 'img') => void;
  setSelectedMapLocId: (id: string) => void;
  setRecipeFilter: (f: string) => void;
  setNpcSearch: (q: string) => void;

  setCommandPaletteOpen: (open: boolean) => void;
  setAssetModalOpen: (open: boolean) => void;
  setProfileModalOpen: (open: boolean) => void;
  openWikiModal: (payload: WikiModalPayload | null) => void;
  showToast: (msg: string, type?: 'success' | 'info' | 'warning') => void;

  // Actions — Lab Racik
  selectBaseProduct: (id: string) => void;
  addIngredient: (name: string) => void;
  removeMixStep: (index: number) => void;
  undoMixStep: () => void;
  resetMix: () => void;
  loadRecipeIntoLab: (baseId: string, ingredients: string[], targetSubTab?: LabSubTabId) => void;
  setLabCalcMode: (mode: 'unit' | 'batch') => void;
  setFilterLabByRank: (on: boolean) => void;
  setCustomProdCost: (baseId: string, val: number) => void;
  setPackaging: (key: 'none' | 'baggie' | 'jar' | 'brick', cost: number) => void;
  setMarkupMult: (val: number) => void;
  setCurfewOn: (on: boolean) => void;
  openSolverForEffects: (effects: string[], npcLabel?: string | null) => void;
  setSolverTargetEffects: (effects: string[]) => void;

  // Actions — Grow Sim
  updateGrowSim: (patch: Partial<AppStore['growSim']>) => void;

  // Actions — Active Profile Data
  setCurrentRank: (rankId: string) => void;
  togglePinRecipe: (recipeId: string) => void;
  saveCustomRecipe: (name: string) => void;
  deleteSavedRecipe: (id: string) => void;
  toggleDealerUnlocked: (dealerId: string) => void;
  toggleCustomerAssigned: (key: string) => void;
  adjustCartelInfluence: (districtId: string, delta: number) => void;
  setCartelInfluenceValue: (districtId: string, value: number) => void;
  toggleRoadmapTask: (taskId: string) => void;
  resetRoadmap: () => void;
  addCustomMapPin: (pin: Omit<MapLocation, 'id' | 'isCustom' | 'cat'>) => void;
  deleteCustomMapPin: (id: string) => void;
  updateDailyRoutine: (patch: Partial<DailyRoutineState>) => void;
  resetDailyRoutineDay: () => void;
  resetWeeklyAtm: () => void;
  updateFactoryPlan: (patch: Partial<FactoryPlan>) => void;

  // Actions — Multi-Profile
  createProfile: (name: string) => void;
  switchProfile: (id: string) => void;
  deleteProfile: (id: string) => void;

  // Actions — Assets & Full Backup
  updateAssetConfig: (patch: Partial<AssetConfig>) => void;
  setAssetCustomLink: (slug: string, url: string) => void;
  resetAssetConfig: () => void;
  bumpAssetVersion: () => void;
  exportFullBackup: () => string;
  importFullBackup: (rawJson: string) => boolean;
}

const initialProfile = createDefaultProfile('Save Utama (Solo)');

function updateActiveProfile(
  profiles: SaveProfile[],
  activeId: string,
  updater: (p: SaveProfile) => SaveProfile
): SaveProfile[] {
  return profiles.map((p) => (p.id === activeId ? updater(p) : p));
}

function normalizeProfile(raw: Partial<SaveProfile>): SaveProfile {
  return {
    ...createDefaultProfile(raw.name || 'Save Utama'),
    ...raw,
    currentRankId: raw.currentRankId || 'kingpin',
    pinnedRecipeIds: Array.isArray(raw.pinnedRecipeIds) ? raw.pinnedRecipeIds : ['c2', 'c8', 'c18'],
    savedRecipes: Array.isArray(raw.savedRecipes) ? raw.savedRecipes : [],
    dealerState: raw.dealerState || { unlocked: {}, assigned: {} },
    cartelInfluence: { ...createDefaultCartelInfluence(), ...(raw.cartelInfluence || {}) },
    roadmapDone: raw.roadmapDone || {},
    customMapPins: Array.isArray(raw.customMapPins) ? raw.customMapPins : [],
    dailyRoutine: { ...createDefaultDailyRoutine(), ...(raw.dailyRoutine || {}) },
    factoryPlan: { ...createDefaultFactoryPlan(), ...(raw.factoryPlan || {}) },
  };
}

export const useAppStore = create<AppStore>()(
  persist(
    (set, get) => ({
      profiles: [initialProfile],
      activeProfileId: initialProfile.id,

      accentTheme: 'emerald',

      activeTab: 'home',
      labSubTab: 'mix',
      territorySubTab: 'map',
      businessSubTab: 'routine',
      wikiSubTab: 'products',
      wikiSearch: '',
      mapFilter: 'Semua',
      mapDisplayMode: 'svg',
      selectedMapLocId: 'loc-motel',
      recipeFilter: 'Semua',
      npcSearch: '',

      selectedBaseId: 'og-kush',
      mixSequence: [],
      labCalcMode: 'unit',
      filterLabByRank: false,
      customProdCosts: {},
      packagingCost: 0,
      packKey: 'none',
      markupMult: 140,
      curfewOn: false,
      solverTargetEffects: [],
      solverNpcLabel: null,

      growSim: {
        pot: 'air',
        light: 'full',
        soil: 'extralong',
        pgr: false,
        speed: false,
        fert: false,
        rack: false,
      },

      assetConfig: DEFAULT_ASSET_CONFIG,
      assetVersion: 1,

      commandPaletteOpen: false,
      assetModalOpen: false,
      profileModalOpen: false,
      wikiModal: null,
      toast: null,

      setAccentTheme: (accentTheme) => {
        if (typeof document !== 'undefined') {
          document.documentElement.setAttribute('data-theme', accentTheme);
        }
        set({ accentTheme });
      },
      setActiveTab: (activeTab) => set({ activeTab }),
      setLabSubTab: (labSubTab) => set({ labSubTab }),
      setTerritorySubTab: (territorySubTab) => set({ territorySubTab }),
      setBusinessSubTab: (businessSubTab) => set({ businessSubTab }),
      setWikiSubTab: (wikiSubTab) => set({ wikiSubTab }),
      setWikiSearch: (wikiSearch) => set({ wikiSearch }),
      setMapFilter: (mapFilter) => set({ mapFilter }),
      setMapDisplayMode: (mapDisplayMode) => set({ mapDisplayMode }),
      setSelectedMapLocId: (selectedMapLocId) => set({ selectedMapLocId }),
      setRecipeFilter: (recipeFilter) => set({ recipeFilter }),
      setNpcSearch: (npcSearch) => set({ npcSearch }),

      setCommandPaletteOpen: (commandPaletteOpen) => set({ commandPaletteOpen }),
      setAssetModalOpen: (assetModalOpen) => set({ assetModalOpen }),
      setProfileModalOpen: (profileModalOpen) => set({ profileModalOpen }),
      openWikiModal: (wikiModal) => set({ wikiModal }),
      showToast: (msg, type = 'success') => set({ toast: { id: Date.now(), msg, type } }),

      selectBaseProduct: (selectedBaseId) => set({ selectedBaseId }),
      addIngredient: (name) => set((s) => ({ mixSequence: [...s.mixSequence, name] })),
      removeMixStep: (index) =>
        set((s) => ({ mixSequence: s.mixSequence.filter((_, i) => i !== index) })),
      undoMixStep: () => set((s) => ({ mixSequence: s.mixSequence.slice(0, -1) })),
      resetMix: () => {
        set({ mixSequence: [] });
        get().showToast('Racikan direset', 'info');
      },
      loadRecipeIntoLab: (baseId, ingredients, targetSubTab = 'mix') => {
        set({
          selectedBaseId: baseId,
          mixSequence: [...ingredients],
          activeTab: 'lab',
          labSubTab: targetSubTab,
        });
        get().showToast(
          targetSubTab === 'shopping'
            ? 'Resep dimuat ke Daftar Belanja!'
            : targetSubTab === 'nego'
              ? 'Resep dimuat ke Kalkulator Nego!'
              : 'Resep dimuat ke Lab Racik!',
          'success'
        );
      },
      setLabCalcMode: (labCalcMode) => set({ labCalcMode }),
      setFilterLabByRank: (filterLabByRank) => set({ filterLabByRank }),
      setCustomProdCost: (baseId, val) =>
        set((s) => ({
          customProdCosts: { ...s.customProdCosts, [baseId]: Math.max(0, val) },
        })),
      setPackaging: (packKey, packagingCost) => set({ packKey, packagingCost }),
      setMarkupMult: (markupMult) => set({ markupMult }),
      setCurfewOn: (curfewOn) => set({ curfewOn }),
      openSolverForEffects: (effects, npcLabel = null) => {
        set({
          solverTargetEffects: effects,
          solverNpcLabel: npcLabel,
          activeTab: 'lab',
          labSubTab: 'solver',
        });
      },
      setSolverTargetEffects: (solverTargetEffects) =>
        set({ solverTargetEffects, solverNpcLabel: null }),

      updateGrowSim: (patch) => set((s) => ({ growSim: { ...s.growSim, ...patch } })),

      setCurrentRank: (currentRankId) => {
        set((s) => ({
          profiles: updateActiveProfile(s.profiles, s.activeProfileId, (p) => ({
            ...p,
            currentRankId,
          })),
        }));
        get().showToast('Rank aktif diperbarui!', 'success');
      },

      togglePinRecipe: (recipeId) => {
        const s = get();
        const active = s.profiles.find((p) => p.id === s.activeProfileId);
        const already = active?.pinnedRecipeIds.includes(recipeId);
        set({
          profiles: updateActiveProfile(s.profiles, s.activeProfileId, (p) => ({
            ...p,
            pinnedRecipeIds: already
              ? p.pinnedRecipeIds.filter((id) => id !== recipeId)
              : [recipeId, ...p.pinnedRecipeIds].slice(0, 6),
          })),
        });
        s.showToast(already ? 'Resep dilepas dari Pin Markas.' : 'Resep di-Pin ke Markas!', 'info');
      },

      saveCustomRecipe: (name) => {
        const s = get();
        if (!s.mixSequence.length) {
          s.showToast('Tambahkan minimal 1 bahan dulu!', 'warning');
          return;
        }
        const trimmed = name.trim();
        if (!trimmed) {
          s.showToast('Nama resep wajib diisi!', 'warning');
          return;
        }
        const recipe: Recipe = {
          id: `u-${Date.now()}`,
          name: trimmed,
          baseId: s.selectedBaseId,
          ingredients: [...s.mixSequence],
          tier: 'Custom',
          note: 'Resep custom tersimpan.',
          isUser: true,
        };
        set({
          profiles: updateActiveProfile(s.profiles, s.activeProfileId, (p) => ({
            ...p,
            savedRecipes: [recipe, ...p.savedRecipes],
            pinnedRecipeIds: [recipe.id, ...p.pinnedRecipeIds].slice(0, 6),
          })),
        });
        s.showToast(`"${trimmed}" tersimpan & di-Pin ke Markas!`, 'success');
      },

      deleteSavedRecipe: (id) => {
        const s = get();
        set({
          profiles: updateActiveProfile(s.profiles, s.activeProfileId, (p) => ({
            ...p,
            savedRecipes: p.savedRecipes.filter((r) => r.id !== id),
            pinnedRecipeIds: p.pinnedRecipeIds.filter((pid) => pid !== id),
          })),
        });
        s.showToast('Resep custom dihapus.', 'info');
      },

      toggleDealerUnlocked: (dealerId) => {
        set((s) => ({
          profiles: updateActiveProfile(s.profiles, s.activeProfileId, (p) => ({
            ...p,
            dealerState: {
              ...p.dealerState,
              unlocked: {
                ...p.dealerState.unlocked,
                [dealerId]: !p.dealerState.unlocked[dealerId],
              },
            },
          })),
        }));
      },

      toggleCustomerAssigned: (key) => {
        set((s) => ({
          profiles: updateActiveProfile(s.profiles, s.activeProfileId, (p) => ({
            ...p,
            dealerState: {
              ...p.dealerState,
              assigned: {
                ...p.dealerState.assigned,
                [key]: !p.dealerState.assigned[key],
              },
            },
          })),
        }));
      },

      adjustCartelInfluence: (districtId, delta) => {
        set((s) => ({
          profiles: updateActiveProfile(s.profiles, s.activeProfileId, (p) => {
            const cur = p.cartelInfluence[districtId] ?? 1000;
            const next = Math.max(0, Math.min(1000, cur + delta));
            return {
              ...p,
              cartelInfluence: { ...p.cartelInfluence, [districtId]: next },
            };
          }),
        }));
      },

      setCartelInfluenceValue: (districtId, value) => {
        set((s) => ({
          profiles: updateActiveProfile(s.profiles, s.activeProfileId, (p) => ({
            ...p,
            cartelInfluence: {
              ...p.cartelInfluence,
              [districtId]: Math.max(0, Math.min(1000, value)),
            },
          })),
        }));
      },

      toggleRoadmapTask: (taskId) => {
        set((s) => ({
          profiles: updateActiveProfile(s.profiles, s.activeProfileId, (p) => ({
            ...p,
            roadmapDone: {
              ...p.roadmapDone,
              [taskId]: !p.roadmapDone[taskId],
            },
          })),
        }));
      },

      resetRoadmap: () => {
        set((s) => ({
          profiles: updateActiveProfile(s.profiles, s.activeProfileId, (p) => ({
            ...p,
            roadmapDone: {},
          })),
        }));
        get().showToast('Progres Roadmap direset!', 'info');
      },

      addCustomMapPin: (pin) => {
        const newPin: MapLocation = {
          ...pin,
          id: `custom-${Date.now()}`,
          cat: 'Pin Kustom',
          isCustom: true,
        };
        set((s) => ({
          selectedMapLocId: newPin.id,
          profiles: updateActiveProfile(s.profiles, s.activeProfileId, (p) => ({
            ...p,
            customMapPins: [...p.customMapPins, newPin],
          })),
        }));
        get().showToast(`Pin "${newPin.name}" ditambahkan ke peta!`, 'success');
      },

      deleteCustomMapPin: (id) => {
        set((s) => ({
          selectedMapLocId: s.selectedMapLocId === id ? 'loc-motel' : s.selectedMapLocId,
          profiles: updateActiveProfile(s.profiles, s.activeProfileId, (p) => ({
            ...p,
            customMapPins: p.customMapPins.filter((c) => c.id !== id),
          })),
        }));
        get().showToast('Pin kustom dihapus.', 'info');
      },

      updateDailyRoutine: (patch) => {
        set((s) => ({
          profiles: updateActiveProfile(s.profiles, s.activeProfileId, (p) => ({
            ...p,
            dailyRoutine: { ...p.dailyRoutine, ...patch },
          })),
        }));
      },

      resetDailyRoutineDay: () => {
        set((s) => ({
          profiles: updateActiveProfile(s.profiles, s.activeProfileId, (p) => ({
            ...p,
            dailyRoutine: {
              ...p.dailyRoutine,
              dayNumber: p.dailyRoutine.dayNumber + 1,
              laundered: {},
              dealerRestocked: {},
              suppliersPaid: {},
              lateNightDone: false,
            },
          })),
        }));
        get().showToast('Ritual harian direset untuk hari baru!', 'success');
      },

      resetWeeklyAtm: () => {
        set((s) => ({
          profiles: updateActiveProfile(s.profiles, s.activeProfileId, (p) => ({
            ...p,
            dailyRoutine: { ...p.dailyRoutine, atmWeeklyDeposited: 0 },
          })),
        }));
        get().showToast('Limit ATM mingguan direset ke $0.', 'info');
      },

      updateFactoryPlan: (patch) => {
        set((s) => ({
          profiles: updateActiveProfile(s.profiles, s.activeProfileId, (p) => ({
            ...p,
            factoryPlan: { ...p.factoryPlan, ...patch },
          })),
        }));
      },

      createProfile: (name) => {
        const trimmed = name.trim();
        if (!trimmed) return;
        const prof = createDefaultProfile(trimmed);
        set((s) => ({
          profiles: [...s.profiles, prof],
          activeProfileId: prof.id,
        }));
        get().showToast(`Profil "${trimmed}" dibuat & diaktifkan!`, 'success');
      },

      switchProfile: (id) => {
        const found = get().profiles.find((p) => p.id === id);
        if (!found) return;
        set({ activeProfileId: id });
        get().showToast(`Pindah ke profil "${found.name}"`, 'info');
      },

      deleteProfile: (id) => {
        const s = get();
        if (s.profiles.length <= 1) {
          s.showToast('Minimal harus ada 1 profil save!', 'warning');
          return;
        }
        const remaining = s.profiles.filter((p) => p.id !== id);
        const nextActive = s.activeProfileId === id ? remaining[0].id : s.activeProfileId;
        set({ profiles: remaining, activeProfileId: nextActive });
        s.showToast('Profil dihapus.', 'info');
      },

      updateAssetConfig: (patch) =>
        set((s) => ({
          assetConfig: { ...s.assetConfig, ...patch },
          assetVersion: s.assetVersion + 1,
        })),

      setAssetCustomLink: (slug, url) =>
        set((s) => {
          const next = { ...s.assetConfig.customLinks };
          if (url) next[slug] = url;
          else delete next[slug];
          return {
            assetConfig: { ...s.assetConfig, customLinks: next },
            assetVersion: s.assetVersion + 1,
          };
        }),

      resetAssetConfig: () => {
        set((s) => ({
          assetConfig: DEFAULT_ASSET_CONFIG,
          assetVersion: s.assetVersion + 1,
        }));
        get().showToast('Konfigurasi link aset direset!', 'info');
      },

      bumpAssetVersion: () => set((s) => ({ assetVersion: s.assetVersion + 1 })),

      exportFullBackup: () => {
        const s = get();
        return JSON.stringify(
          {
            app: 'Schedule I Kingpin Command Center',
            version: 3,
            exportedAt: new Date().toISOString(),
            accentTheme: s.accentTheme,
            activeProfileId: s.activeProfileId,
            profiles: s.profiles,
            assetConfig: s.assetConfig,
          },
          null,
          2
        );
      },

      importFullBackup: (rawJson) => {
        try {
          const parsed = JSON.parse(rawJson.trim());
          if (!Array.isArray(parsed.profiles) || parsed.profiles.length === 0) return false;
          const normalized = parsed.profiles.map((p: Partial<SaveProfile>) => normalizeProfile(p));
          const activeId = normalized.some((p: SaveProfile) => p.id === parsed.activeProfileId)
            ? parsed.activeProfileId
            : normalized[0].id;

          set((s) => ({
            profiles: normalized,
            activeProfileId: activeId,
            accentTheme: parsed.accentTheme || s.accentTheme,
            assetConfig: parsed.assetConfig
              ? { ...DEFAULT_ASSET_CONFIG, ...parsed.assetConfig }
              : s.assetConfig,
            assetVersion: s.assetVersion + 1,
          }));
          return true;
        } catch {
          return false;
        }
      },
    }),
    {
      name: 'schedule1-command-center-v2',
      version: 3,
      migrate: (persisted: unknown) => {
        const state = (persisted || {}) as Record<string, unknown>;
        const profiles = Array.isArray(state.profiles)
          ? state.profiles.map((p) => normalizeProfile(p as Partial<SaveProfile>))
          : [createDefaultProfile('Save Utama (Solo)')];
        return {
          ...state,
          profiles,
          accentTheme: state.accentTheme || 'emerald',
          filterLabByRank: Boolean(state.filterLabByRank),
        };
      },
      partialize: (s) => ({
        profiles: s.profiles,
        activeProfileId: s.activeProfileId,
        accentTheme: s.accentTheme,
        selectedBaseId: s.selectedBaseId,
        mixSequence: s.mixSequence,
        labCalcMode: s.labCalcMode,
        filterLabByRank: s.filterLabByRank,
        customProdCosts: s.customProdCosts,
        packagingCost: s.packagingCost,
        packKey: s.packKey,
        markupMult: s.markupMult,
        curfewOn: s.curfewOn,
        growSim: s.growSim,
        assetConfig: s.assetConfig,
        mapDisplayMode: s.mapDisplayMode,
      }),
    }
  )
);

export function useActiveProfile(): SaveProfile {
  return useAppStore(
    (s) => s.profiles.find((p) => p.id === s.activeProfileId) || s.profiles[0]
  );
}
