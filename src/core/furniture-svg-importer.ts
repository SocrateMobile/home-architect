import {
  CustomFurnitureSvg, CustomFurnitureSvgBox, CustomFurnitureTemplate, FURNITURE_CATEGORIES, FurnitureCategory
} from './types';

/** Taille maximale (octets UTF-8) d'un fichier SVG ou du balisage d'un meuble personnalisé. */
export const MAX_FURNITURE_SVG_BYTES = 64 * 1024;
/** Taille maximale (octets UTF-8) d'un fichier de bibliothèque JSON importé. */
export const MAX_FURNITURE_LIBRARY_BYTES = 1024 * 1024;
/** Dimension par défaut (côté le plus long, en mètres) lors d'un import rapide. */
const DEFAULT_MAJOR_DIMENSION_M = 1.2;
const MIN_DIMENSION_M = 0.1;
const MAX_DIMENSION_M = 20;

const ALLOWED_TAGS = new Set([
  'g', 'path', 'rect', 'circle', 'ellipse', 'line', 'polyline', 'polygon'
]);

const ALLOWED_ATTRS = new Set([
  'd', 'x', 'y', 'width', 'height', 'rx', 'ry', 'cx', 'cy', 'r',
  'x1', 'y1', 'x2', 'y2', 'points',
  'fill', 'stroke', 'stroke-width', 'stroke-linecap', 'stroke-linejoin', 'stroke-miterlimit', 'stroke-dasharray',
  'stroke-dashoffset', 'opacity', 'fill-opacity', 'stroke-opacity', 'fill-rule', 'clip-rule',
  'transform'
]);

const UNSAFE_VALUE_RE = /(?:javascript:|vbscript:|data:|url\s*\(|expression\s*\()/i;
const SAFE_TRANSFORM_RE = /^[a-zA-Z0-9.,+\-\s()]+$/;
const SAFE_NUMBER_LIST_RE = /^[-+0-9eE.,\s]+$/;

export interface ParsedFurnitureSvg {
  customSvg: CustomFurnitureSvg;
  suggestedName: string;
  suggestedWidth: number;
  suggestedLength: number;
}

export interface FurnitureLibraryBundle {
  version: 1;
  name?: string;
  items: CustomFurnitureTemplate[];
}

function escapeXmlAttr(value: string): string {
  return value.replace(/[<>&'"]/g, c => ({
    '<': '&lt;',
    '>': '&gt;',
    '&': '&amp;',
    "'": '&apos;',
    '"': '&quot;'
  }[c] as string));
}

function parseLengthAttr(raw: string | null): number | undefined {
  if (!raw) return undefined;
  const m = raw.trim().match(/^([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(px|mm|cm|m|pt|pc|in)?$/i);
  if (!m) return undefined;
  const val = Number(m[1]);
  if (!Number.isFinite(val) || val <= 0) return undefined;
  return val;
}

function parseViewBox(svgEl: Element): CustomFurnitureSvgBox {
  const vbRaw = svgEl.getAttribute('viewBox');
  if (vbRaw) {
    const parts = vbRaw.trim().split(/[\s,]+/).map(Number);
    if (parts.length === 4 && parts.every(Number.isFinite) && parts[2] > 0 && parts[3] > 0) {
      return { minX: parts[0], minY: parts[1], width: parts[2], height: parts[3] };
    }
  }
  const w = parseLengthAttr(svgEl.getAttribute('width')) ?? 100;
  const h = parseLengthAttr(svgEl.getAttribute('height')) ?? 100;
  return { minX: 0, minY: 0, width: w, height: h };
}

function sanitizeAttribute(name: string, value: string): string | null {
  const lower = name.toLowerCase();
  if (!ALLOWED_ATTRS.has(lower)) return null;
  if (UNSAFE_VALUE_RE.test(value)) return null;
  if (lower === 'transform' && !SAFE_TRANSFORM_RE.test(value)) return null;
  if (lower === 'points' && !SAFE_NUMBER_LIST_RE.test(value)) return null;
  return value;
}

function serializeSanitizedChildren(parent: Element, depth = 0): string {
  if (depth > 16) return '';
  let out = '';
  for (const child of Array.from(parent.children)) {
    const tag = child.localName.toLowerCase();
    if (!ALLOWED_TAGS.has(tag)) {
      // Les conteneurs non vectoriels comme <defs>, <script>, <style>, <foreignObject>, <metadata> sont ignorés.
      continue;
    }
    const attrs: string[] = [];
    for (const attr of Array.from(child.attributes)) {
      const clean = sanitizeAttribute(attr.name, attr.value);
      if (clean !== null) {
        attrs.push(`${attr.name.toLowerCase()}="${escapeXmlAttr(clean)}"`);
      }
    }
    const inner = tag === 'g' ? serializeSanitizedChildren(child, depth + 1) : '';
    const attrStr = attrs.length > 0 ? ` ${attrs.join(' ')}` : '';
    if (tag === 'g') {
      if (inner.length > 0) {
        out += `<g${attrStr}>${inner}</g>`;
      }
    } else {
      out += `<${tag}${attrStr} />`;
    }
  }
  return out;
}

/**
 * Sanitise un objet `CustomFurnitureSvg` déjà parsé (ex. issu d'un projet JSON ou d'une bibliothèque).
 * Retourne `undefined` si le SVG est invalide, vide ou dépasse `MAX_FURNITURE_SVG_BYTES`.
 */
export function sanitizeCustomFurnitureSvg(raw: unknown): CustomFurnitureSvg | undefined {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return undefined;
  const rec = raw as Record<string, unknown>;
  const vbRaw = rec.viewBox;
  const markupRaw = rec.markup;
  if (!vbRaw || typeof vbRaw !== 'object' || Array.isArray(vbRaw) || typeof markupRaw !== 'string') {
    return undefined;
  }
  if (markupRaw.length === 0 || markupRaw.length > MAX_FURNITURE_SVG_BYTES) return undefined;
  const vb = vbRaw as Record<string, unknown>;
  const minX = Number(vb.minX);
  const minY = Number(vb.minY);
  const width = Number(vb.width);
  const height = Number(vb.height);
  if (![minX, minY, width, height].every(Number.isFinite) || width <= 0 || height <= 0) {
    return undefined;
  }
  const wrapped = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${minX} ${minY} ${width} ${height}">${markupRaw}</svg>`;
  const parsed = parseRawSvgToCustom(wrapped);
  return parsed ? { viewBox: { minX, minY, width, height }, markup: parsed.markup } : undefined;
}

function parseRawSvgToCustom(svgText: string): CustomFurnitureSvg | null {
  if (typeof svgText !== 'string' || svgText.trim() === '') return null;
  if (svgText.length > MAX_FURNITURE_SVG_BYTES * 2) return null;
  const parser = new DOMParser();
  const doc = parser.parseFromString(svgText, 'image/svg+xml');
  const parserError = doc.querySelector('parsererror');
  if (parserError) return null;
  const root = doc.documentElement;
  if (!root || root.localName.toLowerCase() !== 'svg') return null;

  const viewBox = parseViewBox(root);
  const markup = serializeSanitizedChildren(root);
  if (!markup || markup.length > MAX_FURNITURE_SVG_BYTES) return null;
  return { viewBox, markup };
}

function deriveNameFromFilename(filename?: string): string {
  if (!filename) return 'Meuble SVG';
  const base = filename.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').trim();
  if (!base) return 'Meuble SVG';
  return base.slice(0, 60);
}

function roundDim(v: number): number {
  return Math.round(Math.min(MAX_DIMENSION_M, Math.max(MIN_DIMENSION_M, v)) * 100) / 100;
}

/**
 * Parse et sanitise un fichier SVG pour en faire un symbole de meuble prêt à être ajouté à la bibliothèque.
 * Lève une erreur explicite si le SVG est invalide, vide ou ne contient aucune primitive vectorielle sûre.
 */
export function parseFurnitureSvg(svgText: string, filename?: string): ParsedFurnitureSvg {
  const customSvg = parseRawSvgToCustom(svgText);
  if (!customSvg) {
    throw new Error('SVG invalide, trop volumineux ou dépourvu de formes vectorielles.');
  }
  const { width, height } = customSvg.viewBox;
  const ratio = width / height;
  let suggestedWidth = DEFAULT_MAJOR_DIMENSION_M;
  let suggestedLength = DEFAULT_MAJOR_DIMENSION_M;
  if (ratio >= 1) {
    suggestedWidth = DEFAULT_MAJOR_DIMENSION_M;
    suggestedLength = roundDim(DEFAULT_MAJOR_DIMENSION_M / ratio);
  } else {
    suggestedLength = DEFAULT_MAJOR_DIMENSION_M;
    suggestedWidth = roundDim(DEFAULT_MAJOR_DIMENSION_M * ratio);
  }
  return {
    customSvg,
    suggestedName: deriveNameFromFilename(filename),
    suggestedWidth,
    suggestedLength
  };
}

function isFurnitureCategory(v: unknown): v is FurnitureCategory {
  return typeof v === 'string' && (FURNITURE_CATEGORIES as readonly string[]).includes(v);
}

/**
 * Parse et valide un fichier JSON de bibliothèque de meubles (`FurnitureLibraryBundle` ou tableau de modèles).
 */
export function parseFurnitureLibraryJson(jsonText: string): CustomFurnitureTemplate[] {
  if (typeof jsonText !== 'string' || jsonText.length > MAX_FURNITURE_LIBRARY_BYTES) {
    throw new Error('Fichier de bibliothèque JSON invalide ou trop volumineux.');
  }
  let raw: unknown;
  try {
    raw = JSON.parse(jsonText);
  } catch {
    throw new Error('Syntaxe JSON invalide.');
  }
  const list = Array.isArray(raw)
    ? raw
    : (raw && typeof raw === 'object' && Array.isArray((raw as Record<string, unknown>).items))
      ? (raw as Record<string, unknown>).items as unknown[]
      : null;
  if (!list) {
    throw new Error('Format de bibliothèque non reconnu (tableau `items` attendu).');
  }
  const valid: CustomFurnitureTemplate[] = [];
  for (const entry of list) {
    if (!entry || typeof entry !== 'object' || Array.isArray(entry)) continue;
    const e = entry as Record<string, unknown>;
    const name = typeof e.name === 'string' ? e.name.trim().slice(0, 80) : '';
    const type = typeof e.type === 'string' ? e.type.trim().slice(0, 80) : '';
    const width = Number(e.width);
    const length = Number(e.length);
    const customSvg = sanitizeCustomFurnitureSvg(e.customSvg);
    if (!name || !type || !customSvg || !Number.isFinite(width) || !Number.isFinite(length) || width <= 0 || length <= 0) {
      continue;
    }
    valid.push({
      type,
      name,
      category: isFurnitureCategory(e.category) ? e.category : 'other',
      width: roundDim(width),
      length: roundDim(length),
      icon: typeof e.icon === 'string' && e.icon.trim() ? e.icon.trim().slice(0, 8) : '🧩',
      ...(typeof e.defaultColor === 'string' && e.defaultColor.trim() ? { defaultColor: e.defaultColor.trim().slice(0, 32) } : {}),
      customSvg
    });
  }
  if (valid.length === 0) {
    throw new Error('Aucun meuble valide trouvé dans la bibliothèque.');
  }
  return valid;
}

/** Sérialise une bibliothèque de meubles personnalisés en JSON exportable. */
export function serializeFurnitureLibraryJson(items: readonly CustomFurnitureTemplate[], libraryName?: string): string {
  const bundle: FurnitureLibraryBundle = {
    version: 1,
    ...(libraryName ? { name: libraryName } : {}),
    items: [...items]
  };
  return JSON.stringify(bundle, null, 2);
}
