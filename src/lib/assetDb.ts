import Dexie, { type EntityTable } from 'dexie';
import { BASE_PRODUCTS, CATEGORY_STYLES } from '../data/products';
import { INGREDIENTS } from '../data/ingredients';
import { WIKI_BIZ_STAFF, WIKI_EQUIPMENT, WIKI_PACK_VEHICLES } from '../data/wiki';
import type { AssetConfig } from '../types';

export interface StoredAsset {
  slug: string;
  blob: Blob;
  mimeType: string;
  updatedAt: number;
}

class ScheduleAssetDB extends Dexie {
  assets!: EntityTable<StoredAsset, 'slug'>;

  constructor() {
    super('ScheduleICommandCenterDB');
    this.version(1).stores({
      assets: 'slug, updatedAt',
    });
  }
}

export const assetDb = new ScheduleAssetDB();

export const DEFAULT_ASSET_CONFIG: AssetConfig = {
  mode: 'auto',
  localPath: 'assets/items',
  localMapPath: 'assets/map/hyland-map.png',
  ext: 'png',
  customLinks: {},
};

export function convertDriveUrl(raw: string): string {
  const s = (raw || '').trim();
  if (!s) return '';
  const m1 = s.match(/\/file\/d\/([a-zA-Z0-9_-]{20,})/);
  if (m1) return `https://lh3.googleusercontent.com/d/${m1[1]}`;
  const m2 = s.match(/[?&]id=([a-zA-Z0-9_-]{20,})/);
  if (m2) return `https://lh3.googleusercontent.com/d/${m2[1]}`;
  if (/^[a-zA-Z0-9_-]{25,}$/.test(s)) return `https://lh3.googleusercontent.com/d/${s}`;
  return s;
}

export async function saveLocalAssetBlob(slug: string, file: File): Promise<void> {
  await assetDb.assets.put({
    slug,
    blob: file,
    mimeType: file.type || 'image/png',
    updatedAt: Date.now(),
  });
}

export async function deleteLocalAssetBlob(slug: string): Promise<void> {
  await assetDb.assets.delete(slug);
}

export async function getLocalAssetBlob(slug: string): Promise<StoredAsset | undefined> {
  return assetDb.assets.get(slug);
}

export async function listStoredAssetSlugs(): Promise<string[]> {
  const keys = await assetDb.assets.toCollection().primaryKeys();
  return keys.map(String);
}

export async function clearAllLocalAssets(): Promise<void> {
  await assetDb.assets.clear();
}

export function resolveRemoteOrLocalUrl(slug: string, config: AssetConfig): string {
  if (config.mode === 'icon' || config.mode === 'indexeddb') return '';
  const custom = convertDriveUrl(config.customLinks[slug] || '');
  const localUrl =
    slug === 'hyland-map'
      ? config.localMapPath || `assets/map/hyland-map.${config.ext}`
      : `${(config.localPath || 'assets/items').replace(/\/+$/, '')}/${slug}.${config.ext || 'png'}`;

  if (config.mode === 'gdrive') return custom;
  if (config.mode === 'local') return localUrl;
  return custom || localUrl;
}

export interface AssetSlugEntry {
  slug: string;
  name: string;
  cat: string;
  icon: string;
}

export function getAllAssetSlugs(): AssetSlugEntry[] {
  return [
    { slug: 'hyland-map', name: 'Peta Kota Hyland Point', cat: 'Map', icon: '🗺️' },
    ...BASE_PRODUCTS.map((p) => ({
      slug: p.slug,
      name: p.name,
      cat: 'Produk Dasar',
      icon: CATEGORY_STYLES[p.category].icon,
    })),
    ...INGREDIENTS.map((i) => ({
      slug: i.slug,
      name: i.name,
      cat: 'Bahan Campuran',
      icon: i.icon,
    })),
    ...WIKI_EQUIPMENT.map((e) => ({
      slug: e.slug,
      name: e.name,
      cat: 'Peralatan',
      icon: e.icon,
    })),
    ...WIKI_PACK_VEHICLES.map((v) => ({
      slug: v.slug,
      name: v.name,
      cat: 'Alat & Kendaraan',
      icon: v.icon,
    })),
    ...WIKI_BIZ_STAFF.map((b) => ({
      slug: b.slug,
      name: b.name,
      cat: 'Properti & Bisnis',
      icon: b.icon,
    })),
  ];
}
