import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { DEFAULT_ASSET_CONFIG } from '../lib/assetDb';
import type {
  AssetConfig,
  ColorMode,
  DailyRoutineState,
  FactoryPlan,
  MapCategory,
  MapLocation,
  Recipe,
  SaveProfile,
} from '../types';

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
    specialVisited: {},
    lateNightDone: false,
  };
}

export function createDefaultFactoryPlan(): FactoryPlan {
  return {
    propertyId: 'bungalow',
    pots: 8,
    bigSprinklers: 1,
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

export function createDefaultProfile(name = 'Save Utama'): SaveProfile {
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

function updateActiveProfile(
  profiles: SaveProfile[],
  activeId: string,
  updater: (p: SaveProfile) => SaveProfile
): SaveProfile[] {
  return profiles.map((p) => (p.id === activeId ? updater(p) : p));
}

interface AppStore {
  colorMode: ColorMode;
  profiles: SaveProfile[];
  activeProfileId: string;

  // Map UI
  mapFilter: 'Semua' | MapCategory;
  mapDisplayMode: 'svg' | 'img';
  selectedMapLocId: string;

  // Play Lab state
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

  // Ephemeral UI
  commandPaletteOpen: boolean;
  settingsOpen: boolean;
  settingsTab: 'general' | 'profiles' | 'assets';
  toast: ToastState | null;

  // Actions
  setColorMode: (mode: ColorMode) => void;
  toggleColorMode: () => void;
  setMapFilter: (cat: 'Semua' | MapCategory) => void;
  setMapDisplayMode: (mode: 'svg' | 'img') => void;
  setSelectedMapLocId: (id: string) => void;

  setCommandPaletteOpen: (open: boolean) => void;
  openSettings: (tab?: 'general' | 'profiles' | 'assets') => void;
  closeSettings: () => void;
  showToast: (msg: string, type?: 'success' | 'info' | 'warning') => void;

  // Lab actions
  selectBaseProduct: (id: string) => void;
  addIngredient: (name: string) => void;
  removeMixStep: (index: number) => void;
  undoMixStep: () => void;
  resetMix: () => void;
  loadRecipeIntoLab: (baseId: string, ingredients: string[]) => void;
  setLabCalcMode: (mode: 'unit' | 'batch') => void;
  setFilterLabByRank: (on: boolean) => void;
  setCustomProdCost: (baseId: string, val: number) => void;
  setPackaging: (key: 'none' | 'baggie' | 'jar' | 'brick', cost: number) => void;
  setMarkupMult: (val: number) => void;
  setCurfewOn: (on: boolean) => void;
  setSolverPreset: (effects: string[], npcLabel?: string | null) => void;

  updateGrowSim: (patch: Partial<AppStore['growSim']>) => void;

  // Profile actions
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

  createProfile: (name: string) => void;
  switchProfile: (id: string) => void;
  deleteProfile: (id: string) => void;

  updateAssetConfig: (patch: Partial<AssetConfig>) => void;
  setAssetCustomLink: (slug: string, url: string) => void;
  resetAssetConfig: () => void;
  bumpAssetVersion: () => void;
  exportFullBackup: () => string;
  importFullBackup: (rawJson: string) => boolean;
}

const initialProfile = createDefaultProfile('Save Utama');

export const useAppStore = create<AppStore>()(
  persist(
    (set, get) => ({
      colorMode: 'dark',
      profiles: [initialProfile],
      activeProfileId: initialProfile.id,

      mapFilter: 'Semua',
      mapDisplayMode: 'svg',
      selectedMapLocId: 'loc-motel',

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
      settingsOpen: false,
      settingsTab: 'general',
      toast: null,

      setColorMode: (colorMode) => {
        if (typeof document !== 'undefined') {
          document.documentElement.setAttribute('data-color-mode', colorMode);
        }
        set({ colorMode });
      },
      toggleColorMode: () => {
        const next = get().colorMode === 'dark' ? 'light' : 'dark';
        get().setColorMode(next);
      },

      setMapFilter: (mapFilter) => set({ mapFilter }),
      setMapDisplayMode: (mapDisplayMode) => set({ mapDisplayMode }),
      setSelectedMapLocId: (selectedMapLocId) => set({ selectedMapLocId }),

      setCommandPaletteOpen: (commandPaletteOpen) => set({ commandPaletteOpen }),
      openSettings: (tab = 'general') => set({ settingsOpen: true, settingsTab: tab }),
      closeSettings: () => set({ settingsOpen: false }),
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
      loadRecipeIntoLab: (baseId, ingredients) => {
        set({ selectedBaseId: baseId, mixSequence: [...ingredients] });
        get().showToast('Resep dimuat ke Mix Lab', 'success');
      },
      setLabCalcMode: (labCalcMode) => set({ labCalcMode }),
      setFilterLabByRank: (filterLabByRank) => set({ filterLabByRank }),
      setCustomProdCost: (baseId, val) =>
        set((s) => ({ customProdCosts: { ...s.customProdCosts, [baseId]: Math.max(0, val) } })),
      setPackaging: (packKey, packagingCost) => set({ packKey, packagingCost }),
      setMarkupMult: (markupMult) => set({ markupMult }),
      setCurfewOn: (curfewOn) => set({ curfewOn }),
      setSolverPreset: (solverTargetEffects, solverNpcLabel = null) =>
        set({ solverTargetEffects, solverNpcLabel }),

      updateGrowSim: (patch) => set((s) => ({ growSim: { ...s.growSim, ...patch } })),

      setCurrentRank: (currentRankId) => {
        set((s) => ({
          profiles: updateActiveProfile(s.profiles, s.activeProfileId, (p) => ({
            ...p,
            currentRankId,
          })),
        }));
        get().showToast('Rank aktif diperbarui', 'success');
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
        s.showToast(already ? 'Pin dilepas' : 'Resep di-pin ke Deals', 'info');
      },

      saveCustomRecipe: (name) => {
        const s = get();
        if (!s.mixSequence.length) {
          s.showToast('Tambahkan minimal 1 bahan dulu', 'warning');
          return;
        }
        const trimmed = name.trim();
        if (!trimmed) {
          s.showToast('Nama resep wajib diisi', 'warning');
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
        s.showToast(`"${trimmed}" disimpan & di-pin`, 'success');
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
        s.showToast('Resep dihapus', 'info');
      },

      toggleDealerUnlocked: (dealerId) =>
        set((s) => ({
          profiles: updateActiveProfile(s.profiles, s.activeProfileId, (p) => ({
            ...p,
            dealerState: {
              ...p.dealerState,
              unlocked: { ...p.dealerState.unlocked, [dealerId]: !p.dealerState.unlocked[dealerId] },
            },
          })),
        })),

      toggleCustomerAssigned: (key) =>
        set((s) => ({
          profiles: updateActiveProfile(s.profiles, s.activeProfileId, (p) => ({
            ...p,
            dealerState: {
              ...p.dealerState,
              assigned: { ...p.dealerState.assigned, [key]: !p.dealerState.assigned[key] },
            },
          })),
        })),

      adjustCartelInfluence: (districtId, delta) =>
        set((s) => ({
          profiles: updateActiveProfile(s.profiles, s.activeProfileId, (p) => {
            const cur = p.cartelInfluence[districtId] ?? 1000;
            return {
              ...p,
              cartelInfluence: {
                ...p.cartelInfluence,
                [districtId]: Math.max(0, Math.min(1000, cur + delta)),
              },
            };
          }),
        })),

      setCartelInfluenceValue: (districtId, value) =>
        set((s) => ({
          profiles: updateActiveProfile(s.profiles, s.activeProfileId, (p) => ({
            ...p,
            cartelInfluence: {
              ...p.cartelInfluence,
              [districtId]: Math.max(0, Math.min(1000, value)),
            },
          })),
        })),

      toggleRoadmapTask: (taskId) =>
        set((s) => ({
          profiles: updateActiveProfile(s.profiles, s.activeProfileId, (p) => ({
            ...p,
            roadmapDone: { ...p.roadmapDone, [taskId]: !p.roadmapDone[taskId] },
          })),
        })),

      resetRoadmap: () => {
        set((s) => ({
          profiles: updateActiveProfile(s.profiles, s.activeProfileId, (p) => ({
            ...p,
            roadmapDone: {},
          })),
        }));
        get().showToast('Progres Roadmap direset', 'info');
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
        get().showToast(`Pin "${newPin.name}" ditambahkan`, 'success');
      },

      deleteCustomMapPin: (id) => {
        set((s) => ({
          selectedMapLocId: s.selectedMapLocId === id ? 'loc-motel' : s.selectedMapLocId,
          profiles: updateActiveProfile(s.profiles, s.activeProfileId, (p) => ({
            ...p,
            customMapPins: p.customMapPins.filter((c) => c.id !== id),
          })),
        }));
        get().showToast('Pin kustom dihapus', 'info');
      },

      updateDailyRoutine: (patch) =>
        set((s) => ({
          profiles: updateActiveProfile(s.profiles, s.activeProfileId, (p) => ({
            ...p,
            dailyRoutine: { ...p.dailyRoutine, ...patch },
          })),
        })),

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
              specialVisited: {},
              lateNightDone: false,
            },
          })),
        }));
        get().showToast('Hari baru dimulai — ceklis harian direset', 'success');
      },

      resetWeeklyAtm: () => {
        set((s) => ({
          profiles: updateActiveProfile(s.profiles, s.activeProfileId, (p) => ({
            ...p,
            dailyRoutine: { ...p.dailyRoutine, atmWeeklyDeposited: 0 },
          })),
        }));
        get().showToast('Limit ATM mingguan direset ke $0', 'info');
      },

      updateFactoryPlan: (patch) =>
        set((s) => ({
          profiles: updateActiveProfile(s.profiles, s.activeProfileId, (p) => ({
            ...p,
            factoryPlan: { ...p.factoryPlan, ...patch },
          })),
        })),

      createProfile: (name) => {
        const trimmed = name.trim();
        if (!trimmed) return;
        const prof = createDefaultProfile(trimmed);
        set((s) => ({ profiles: [...s.profiles, prof], activeProfileId: prof.id }));
        get().showToast(`Profil "${trimmed}" aktif`, 'success');
      },

      switchProfile: (id) => {
        const found = get().profiles.find((p) => p.id === id);
        if (!found) return;
        set({ activeProfileId: id });
        get().showToast(`Pindah ke "${found.name}"`, 'info');
      },

      deleteProfile: (id) => {
        const s = get();
        if (s.profiles.length <= 1) {
          s.showToast('Minimal harus ada 1 profil save', 'warning');
          return;
        }
        const remaining = s.profiles.filter((p) => p.id !== id);
        set({
          profiles: remaining,
          activeProfileId: s.activeProfileId === id ? remaining[0].id : s.activeProfileId,
        });
        s.showToast('Profil dihapus', 'info');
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
        set((s) => ({ assetConfig: DEFAULT_ASSET_CONFIG, assetVersion: s.assetVersion + 1 }));
        get().showToast('Konfigurasi link gambar direset', 'info');
      },

      bumpAssetVersion: () => set((s) => ({ assetVersion: s.assetVersion + 1 })),

      exportFullBackup: () => {
        const s = get();
        return JSON.stringify(
          {
            app: 'Schedule I Atlas',
            version: 4,
            exportedAt: new Date().toISOString(),
            colorMode: s.colorMode,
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
            colorMode: parsed.colorMode === 'light' ? 'light' : s.colorMode,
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
      version: 4,
      migrate: (persisted: unknown) => {
        const state = (persisted || {}) as Record<string, unknown>;
        const profiles = Array.isArray(state.profiles)
          ? state.profiles.map((p) => normalizeProfile(p as Partial<SaveProfile>))
          : [createDefaultProfile('Save Utama')];
        return {
          ...state,
          colorMode: state.colorMode === 'light' ? 'light' : 'dark',
          profiles,
        };
      },
      partialize: (s) => ({
        colorMode: s.colorMode,
        profiles: s.profiles,
        activeProfileId: s.activeProfileId,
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
