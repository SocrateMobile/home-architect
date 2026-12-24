import { describe, it, expect, beforeEach } from 'vitest';
import {
  parseFurnitureLibraryJson,
  parseFurnitureSvg,
  sanitizeCustomFurnitureSvg,
  serializeFurnitureLibraryJson
} from '../../src/core/furniture-svg-importer';
import {
  addCustomFurnitureTemplate,
  clearCustomFurnitureLibrary,
  findCustomFurnitureTemplate,
  getCustomFurnitureLibrary,
  importCustomFurnitureTemplates,
  removeCustomFurnitureTemplate,
  resetCustomFurnitureCacheForTests
} from '../../src/core/furniture-library';
import { furnitureSymbolMarkup } from '../../src/core/furniture-catalog';
import { createFurniture, parseDrawerPayload } from '../../src/canvas/editing';
import { normalizeProject } from '../../src/core/project-model';

describe('SVG Furniture Importer & Custom Library', () => {
  beforeEach(() => {
    resetCustomFurnitureCacheForTests();
    clearCustomFurnitureLibrary();
  });

  it('parses a valid SVG and derives aspect-ratio dimensions and name', () => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 100">
      <rect x="0" y="0" width="200" height="100" fill="#334155" stroke="#94a3b8" stroke-width="2" />
      <circle cx="100" cy="50" r="20" fill="#38bdf8" />
    </svg>`;
    const parsed = parseFurnitureSvg(svg, 'canape-design.svg');
    expect(parsed.suggestedName).toBe('canape design');
    expect(parsed.suggestedWidth).toBe(1.2);
    expect(parsed.suggestedLength).toBe(0.6);
    expect(parsed.customSvg.viewBox).toEqual({ minX: 0, minY: 0, width: 200, height: 100 });
    expect(parsed.customSvg.markup).toContain('<rect');
    expect(parsed.customSvg.markup).toContain('<circle');
  });

  it('sanitizes dangerous tags and attributes from imported SVGs', () => {
    const dirtySvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 50">
      <script>alert(1)</script>
      <foreignObject width="10" height="10"><div>xss</div></foreignObject>
      <rect x="0" y="0" width="50" height="50" fill="#fff" onclick="alert(2)" />
      <path d="M 0 0 L 50 50" stroke="url(javascript:alert(3))" />
    </svg>`;
    const parsed = parseFurnitureSvg(dirtySvg, 'test.svg');
    expect(parsed.customSvg.markup).not.toContain('script');
    expect(parsed.customSvg.markup).not.toContain('foreignObject');
    expect(parsed.customSvg.markup).not.toContain('onclick');
    expect(parsed.customSvg.markup).not.toContain('javascript:');
    expect(parsed.customSvg.markup).toContain('<rect');
    expect(parsed.customSvg.markup).toContain('<path');
  });

  it('rejects empty or script-only SVGs', () => {
    expect(() => parseFurnitureSvg('<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>')).toThrow();
    expect(() => parseFurnitureSvg('not xml at all')).toThrow();
  });

  it('manages custom furniture library add, find, export/import, and remove', () => {
    const parsed = parseFurnitureSvg('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect x="0" y="0" width="100" height="100" fill="#64748b"/></svg>', 'pouf.svg');
    const tpl = addCustomFurnitureTemplate({
      name: 'Pouf Rond',
      category: 'seating',
      width: 0.8,
      length: 0.8,
      customSvg: parsed.customSvg
    });

    expect(getCustomFurnitureLibrary()).toHaveLength(1);
    expect(findCustomFurnitureTemplate(tpl.type)?.name).toBe('Pouf Rond');
    expect(parseDrawerPayload({ kind: 'furniture', furnitureType: tpl.type, customTemplate: tpl })).toEqual({
      kind: 'furniture',
      furnitureType: tpl.type,
      customTemplate: tpl
    });

    const json = serializeFurnitureLibraryJson(getCustomFurnitureLibrary(), 'Test Lib');
    clearCustomFurnitureLibrary();
    expect(getCustomFurnitureLibrary()).toHaveLength(0);

    const imported = parseFurnitureLibraryJson(json);
    const addedCount = importCustomFurnitureTemplates(imported);
    expect(addedCount).toBe(1);
    expect(findCustomFurnitureTemplate(tpl.type)?.name).toBe('Pouf Rond');

    expect(removeCustomFurnitureTemplate(tpl.type)).toBe(true);
    expect(getCustomFurnitureLibrary()).toHaveLength(0);
  });

  it('creates FurnitureItem with customSvg, renders SVG markup, and normalizes safely', () => {
    const parsed = parseFurnitureSvg('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 50"><rect x="0" y="0" width="100" height="50" fill="#0ea5e9"/></svg>', 'banc.svg');
    const tpl = addCustomFurnitureTemplate({
      name: 'Banc Entrée',
      category: 'seating',
      width: 1.4,
      length: 0.45,
      customSvg: parsed.customSvg
    });

    const item = createFurniture(tpl.type, { x: 2, y: 3 }, [], tpl);
    expect(item).not.toBeNull();
    expect(item!.customSvg).toEqual(parsed.customSvg);

    const markup = furnitureSymbolMarkup(item!, { pixelsPerMeter: 50 });
    expect(markup).toContain('furniture-custom-svg');
    expect(markup).toContain('<rect');

    const normalized = normalizeProject({
      id: 'test',
      name: 'Test',
      walls: [],
      openings: [],
      rooms: [],
      bindings: [],
      furniture: [
        item!,
        {
          id: 'bad',
          type: 'custom_svg_bad',
          name: 'Bad',
          category: 'other',
          position: { x: 1, y: 1 },
          width: 1,
          length: 1,
          rotation: 0,
          customSvg: {
            viewBox: { minX: 0, minY: 0, width: 10, height: 10 },
            markup: '<script>alert(1)</script>'
          }
        }
      ]
    });

    expect(normalized.furniture).toHaveLength(2);
    expect(normalized.furniture![0].customSvg).toBeDefined();
    expect(normalized.furniture![1].customSvg).toBeUndefined();
    expect(sanitizeCustomFurnitureSvg(null)).toBeUndefined();
  });
});
