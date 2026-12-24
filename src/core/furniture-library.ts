import { CustomFurnitureSvg, CustomFurnitureTemplate, FurnitureCategory } from './types';
import { parseFurnitureLibraryJson, sanitizeCustomFurnitureSvg, serializeFurnitureLibraryJson } from './furniture-svg-importer';

export const CUSTOM_FURNITURE_STORAGE_KEY = 'home_architect_custom_furniture_v1';
export const CUSTOM_FURNITURE_PREFIX = 'custom_svg_';

type LibraryListener = () => void;

const listeners = new Set<LibraryListener>();
let memoryCache: CustomFurnitureTemplate[] | null = null;

function readStorage(): CustomFurnitureTemplate[] {
  if (memoryCache !== null) return memoryCache;
  try {
    if (typeof localStorage === 'undefined') {
      memoryCache = [];
      return memoryCache;
    }
    const raw = localStorage.getItem(CUSTOM_FURNITURE_STORAGE_KEY);
    if (!raw) {
      memoryCache = [];
      return memoryCache;
    }
    const parsed = parseFurnitureLibraryJson(raw);
    memoryCache = parsed;
    return parsed;
  } catch {
    memoryCache = [];
    return memoryCache;
  }
}

function writeStorage(items: CustomFurnitureTemplate[]): void {
  memoryCache = items;
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(CUSTOM_FURNITURE_STORAGE_KEY, serializeFurnitureLibraryJson(items));
    }
  } catch {
    // Quota dépassé ou stockage indisponible : on conserve le cache mémoire pour la session.
  }
  for (const listener of listeners) {
    try {
      listener();
    } catch {
      // Un abonné défaillant ne doit pas bloquer les autres.
    }
  }
}

export function generateCustomFurnitureType(name: string): string {
  const slug = name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 32) || 'item';
  const rand = Math.random().toString(36).slice(2, 7);
  return `${CUSTOM_FURNITURE_PREFIX}${slug}_${rand}`;
}

export function getCustomFurnitureLibrary(): readonly CustomFurnitureTemplate[] {
  return readStorage();
}

export function findCustomFurnitureTemplate(type: string): CustomFurnitureTemplate | undefined {
  if (!type) return undefined;
  return readStorage().find(item => item.type === type);
}

export interface NewCustomFurnitureInput {
  name: string;
  category: FurnitureCategory;
  width: number;
  length: number;
  customSvg: CustomFurnitureSvg;
  icon?: string;
  defaultColor?: string;
}

/** Ajoute un meuble SVG personnalisé à la bibliothèque et retourne le modèle créé. */
export function addCustomFurnitureTemplate(input: NewCustomFurnitureInput): CustomFurnitureTemplate {
  const cleanSvg = sanitizeCustomFurnitureSvg(input.customSvg);
  if (!cleanSvg) {
    throw new Error('SVG personnalisé invalide.');
  }
  const template: CustomFurnitureTemplate = {
    type: generateCustomFurnitureType(input.name),
    name: input.name.trim().slice(0, 80) || 'Meuble SVG',
    category: input.category,
    width: Math.max(0.1, Math.min(20, Math.round(input.width * 100) / 100)),
    length: Math.max(0.1, Math.min(20, Math.round(input.length * 100) / 100)),
    icon: input.icon?.trim() || '🧩',
    ...(input.defaultColor ? { defaultColor: input.defaultColor } : {}),
    customSvg: cleanSvg
  };
  const next = [...readStorage(), template];
  writeStorage(next);
  return template;
}

/** Importe une liste de modèles (ex. depuis un fichier JSON) en évitant les doublons de `type`. */
export function importCustomFurnitureTemplates(templates: readonly CustomFurnitureTemplate[]): number {
  const existing = readStorage();
  const byType = new Map(existing.map(item => [item.type, item]));
  let added = 0;
  for (const tpl of templates) {
    const cleanSvg = sanitizeCustomFurnitureSvg(tpl.customSvg);
    if (!cleanSvg) continue;
    const type = tpl.type.startsWith(CUSTOM_FURNITURE_PREFIX) ? tpl.type : generateCustomFurnitureType(tpl.name);
    if (!byType.has(type)) added++;
    byType.set(type, { ...tpl, type, customSvg: cleanSvg });
  }
  writeStorage([...byType.values()]);
  return added;
}

export function removeCustomFurnitureTemplate(type: string): boolean {
  const current = readStorage();
  const next = current.filter(item => item.type !== type);
  if (next.length === current.length) return false;
  writeStorage(next);
  return true;
}

export function clearCustomFurnitureLibrary(): void {
  writeStorage([]);
}

export function subscribeCustomFurnitureLibrary(listener: LibraryListener): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Réinitialise le cache mémoire (utile dans les tests unitaires). */
export function resetCustomFurnitureCacheForTests(): void {
  memoryCache = null;
}
