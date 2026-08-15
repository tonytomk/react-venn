import { Venn2Data, Venn3Data, VennTheme, VennDataItem } from './types';

export interface Point {
  x: number;
  y: number;
}

export interface Circle {
  x: number;
  y: number;
  r: number;
}

export interface RegionPath {
  id: string;
  path: string; // The base path string (or empty if using ellipse/includes)
  labelPosition: Point;
  label: string;
  value: number;
  
  // For 4-set diagrams using clip/mask
  isMasked?: boolean;
  baseId?: string;       // Which shape to draw (e.g. 'A')
  clipIds?: string[];    // Which shapes to clip to (e.g. ['B', 'C'])
  maskIds?: string[];    // Which shapes to exclude (e.g. ['D'])
}

const REGION_IDS_2 = ['A', 'B', 'AB'] as const;
const REGION_IDS_3 = ['A', 'B', 'C', 'AB', 'BC', 'CA', 'ABC'] as const;
const REGION_IDS_4 = [
  'A', 'B', 'C', 'D',
  'AB', 'AC', 'AD', 'BC', 'BD', 'CD',
  'ABC', 'ABD', 'ACD', 'BCD',
  'ABCD'
] as const;

const REGION_IDS_5 = [
  'A', 'B', 'C', 'D', 'E',
  'AB', 'AC', 'AD', 'AE', 'BC', 'BD', 'BE', 'CD', 'CE', 'DE',
  'ABC', 'ABD', 'ABE', 'ACD', 'ACE', 'ADE', 'BCD', 'BCE', 'BDE', 'CDE',
  'ABCD', 'ABCE', 'ABDE', 'ACDE', 'BCDE',
  'ABCDE'
] as const;

const DEFAULT_LABELS_2: Record<(typeof REGION_IDS_2)[number], string> = {
  A: 'Set A',
  B: 'Set B',
  AB: 'Set A & Set B',
};

const DEFAULT_LABELS_3: Record<(typeof REGION_IDS_3)[number], string> = {
  A: 'Set A',
  B: 'Set B',
  C: 'Set C',
  AB: 'Set A & Set B',
  BC: 'Set B & Set C',
  CA: 'Set C & Set A',
  ABC: 'Set A & Set B & Set C',
};

const DEFAULT_LABELS_4: Record<(typeof REGION_IDS_4)[number], string> = {
  A: 'Set A', B: 'Set B', C: 'Set C', D: 'Set D',
  AB: 'A & B', AC: 'A & C', AD: 'A & D', BC: 'B & C', BD: 'B & D', CD: 'C & D',
  ABC: 'A & B & C', ABD: 'A & B & D', ACD: 'A & C & D', BCD: 'B & C & D',
  ABCD: 'A & B & C & D',
};

const DEFAULT_LABELS_5: Record<(typeof REGION_IDS_5)[number], string> = {
  A: 'Set A', B: 'Set B', C: 'Set C', D: 'Set D', E: 'Set E',
  AB: 'A & B', AC: 'A & C', AD: 'A & D', AE: 'A & E',
  BC: 'B & C', BD: 'B & D', BE: 'B & E',
  CD: 'C & D', CE: 'C & E', DE: 'D & E',
  ABC: 'A & B & C', ABD: 'A & B & D', ABE: 'A & B & E', ACD: 'A & C & D', ACE: 'A & C & E', ADE: 'A & D & E',
  BCD: 'B & C & D', BCE: 'B & C & E', BDE: 'B & D & E', CDE: 'C & D & E',
  ABCD: 'A & B & C & D', ABCE: 'A & B & C & E', ABDE: 'A & B & D & E', ACDE: 'A & C & D & E', BCDE: 'B & C & D & E',
  ABCDE: 'A & B & C & D & E',
};

/**
 * Converts a sets array to a region id (e.g. ['A', 'B'] → 'AB').
 */
export function setsToRegionId(sets: string[]): string {
  return [...sets].sort().join('');
}

/**
 * Parses array-based Venn data into internal region values and label map.
 */
export function parseVennDataItems(
  items: VennDataItem[],
  setsCount: 2 | 3 | 4 | 5
): { values: any; regionLabels: Record<string, string> } {
  const validRegions = setsCount === 2 ? REGION_IDS_2 : setsCount === 3 ? REGION_IDS_3 : setsCount === 4 ? REGION_IDS_4 : REGION_IDS_5;
  let values: any;
  if (setsCount === 2) {
    values = { A: 0, B: 0, AB: 0 };
  } else if (setsCount === 3) {
    values = { A: 0, B: 0, C: 0, AB: 0, BC: 0, CA: 0, ABC: 0 };
  } else if (setsCount === 4) {
    values = {
      A: 0, B: 0, C: 0, D: 0,
      AB: 0, AC: 0, AD: 0, BC: 0, BD: 0, CD: 0,
      ABC: 0, ABD: 0, ACD: 0, BCD: 0, ABCD: 0
    };
  } else {
    values = {
      A: 0, B: 0, C: 0, D: 0, E: 0,
      AB: 0, AC: 0, AD: 0, AE: 0, BC: 0, BD: 0, BE: 0, CD: 0, CE: 0, DE: 0,
      ABC: 0, ABD: 0, ABE: 0, ACD: 0, ACE: 0, ADE: 0, BCD: 0, BCE: 0, BDE: 0, CDE: 0,
      ABCD: 0, ABCE: 0, ABDE: 0, ACDE: 0, BCDE: 0,
      ABCDE: 0
    };
  }
  const regionLabels: Record<string, string> = {};

  for (const item of items) {
    let id = setsToRegionId(item.sets);
    // The 3-set public region key is historically `CA`, while sorting the
    // input set names produces `AC`.
    if (setsCount === 3 && id === 'AC') id = 'CA';
    if ((validRegions as readonly string[]).includes(id)) {
      (values as Record<string, number>)[id] = item.value;
      regionLabels[id] = item.name;
    }
  }

  return { values, regionLabels };
}

function resolveRegionLabel(
  id: string,
  regionLabels: Record<string, string>,
  defaults: Record<string, string>
): string {
  return regionLabels[id] ?? defaults[id] ?? id;
}
export const THEMES: Record<string, VennTheme> = {
  classic: {
    A: '#3b82f6', // blue
    B: '#ef4444', // red
    C: '#eab308', // yellow
    D: '#a855f7', // purple
    E: '#14b8a6', // teal
    AB: '#8b5cf6', // violet
    BC: '#f97316', // orange
    CA: '#10b981', // emerald
    ABC: '#a16207', // warm amber for the three-way overlap
    stroke: '#ffffff',
    hoverStroke: '#1e293b',
    text: '#1e293b',
    valueText: '#475569',
    tooltipBg: 'rgba(255, 255, 255, 0.95)',
    tooltipText: '#0f172a',
    tooltipBorder: '#e2e8f0',
  },
  pastel: {
    A: '#cbd5e1', // slate
    B: '#fecdd3', // rose
    C: '#fef9c3', // yellow
    AB: '#e0e7ff', // indigo
    BC: '#ffedd5', // orange
    CA: '#d1fae5', // emerald
    ABC: '#f1f5f9', // slate light
    stroke: '#ffffff',
    hoverStroke: '#64748b',
    text: '#334155',
    valueText: '#475569',
    tooltipBg: 'rgba(255, 255, 255, 0.95)',
    tooltipText: '#1e293b',
    tooltipBorder: '#cbd5e1',
  },
  dark: {
    A: '#0ea5e9', // sky
    B: '#ec4899', // pink
    C: '#a855f7', // purple
    AB: '#d946ef', // fuchsia
    BC: '#f43f5e', // rose
    CA: '#6366f1', // indigo
    ABC: '#f8fafc', // white
    stroke: '#0f172a',
    hoverStroke: '#38bdf8',
    text: '#f8fafc',
    valueText: '#cbd5e1',
    tooltipBg: 'rgba(15, 23, 42, 0.95)',
    tooltipText: '#f8fafc',
    tooltipBorder: '#334155',
  },
  sunset: {
    A: '#f43f5e', // rose
    B: '#f97316', // orange
    C: '#eab308', // yellow
    AB: '#fb923c', // light orange
    BC: '#fdba74', // lighter orange
    CA: '#fca5a5', // light red
    ABC: '#fef08a', // light yellow
    stroke: '#ffffff',
    hoverStroke: '#4c0519',
    text: '#4c0519',
    valueText: '#881337',
    tooltipBg: 'rgba(255, 255, 255, 0.95)',
    tooltipText: '#4c0519',
    tooltipBorder: '#fecdd3',
  },
  emerald: {
    A: '#059669', // emerald
    B: '#0d9488', // teal
    C: '#10b981', // green
    AB: '#14b8a6', // teal light
    BC: '#2dd4bf', // teal lighter
    CA: '#34d399', // green light
    ABC: '#047857', // green dark
    stroke: '#ffffff',
    hoverStroke: '#064e3b',
    text: '#064e3b',
    valueText: '#065f46',
    tooltipBg: 'rgba(255, 255, 255, 0.95)',
    tooltipText: '#064e3b',
    tooltipBorder: '#a7f3d0',
  },
};

/**
 * Calculates the intersection points of two circles.
 */
export function getCircleIntersections(c1: Circle, c2: Circle): { p1: Point; p2: Point } | null {
  const dx = c2.x - c1.x;
  const dy = c2.y - c1.y;
  const d = Math.hypot(dx, dy);

  // No intersection if too far or one is inside the other
  if (d > c1.r + c2.r || d < Math.abs(c1.r - c2.r) || d === 0) {
    return null;
  }

  const a = (c1.r * c1.r - c2.r * c2.r + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, c1.r * c1.r - a * a));

  // Point where the chord intersects the line of centers
  const x0 = c1.x + (a * dx) / d;
  const y0 = c1.y + (a * dy) / d;

  // Offsets from the chord intersection
  const rx = -(dy * h) / d;
  const ry = (dx * h) / d;

  return {
    p1: { x: x0 + rx, y: y0 + ry },
    p2: { x: x0 - rx, y: y0 - ry },
  };
}

/**
 * Helper to classify two intersections between c1 and c2
 * as 'inner' (closer to refPoint) and 'outer' (further from refPoint).
 */
export function getIntersectionsWithReference(
  c1: Circle,
  c2: Circle,
  refPoint: Point
): { inner: Point; outer: Point } {
  const pts = getCircleIntersections(c1, c2);
  if (!pts) {
    // Return dummy points if no intersection
    return { inner: { x: c1.x, y: c1.y }, outer: { x: c2.x, y: c2.y } };
  }
  const d1 = Math.hypot(pts.p1.x - refPoint.x, pts.p1.y - refPoint.y);
  const d2 = Math.hypot(pts.p2.x - refPoint.x, pts.p2.y - refPoint.y);
  
  if (d1 < d2) {
    return { inner: pts.p1, outer: pts.p2 };
  } else {
    return { inner: pts.p2, outer: pts.p1 };
  }
}

/**
 * Generate SVG paths and label positions for a 2-set Venn Diagram.
 */
export function get2SetVennPaths(
  width: number,
  height: number,
  customRadius?: number,
  spacingFactor = 0.55,
  data: Venn2Data = { A: 0, B: 0, AB: 0 },
  regionLabels: Record<string, string> = {}
): RegionPath[] {
  const cx = width / 2;
  const cy = height / 2;

  // Choose appropriate radius based on container dimensions
  const r = customRadius || Math.min(width, height) * 0.28;
  // Distance between centers
  const d = 2 * r * spacingFactor;

  const cA: Circle = { x: cx - d / 2, y: cy, r };
  const cB: Circle = { x: cx + d / 2, y: cy, r };

  const pts = getCircleIntersections(cA, cB);
  if (!pts) {
    return [];
  }

  // Symmetrical layout, sort vertical intersections by y-coordinate
  const p1 = pts.p1.y < pts.p2.y ? pts.p1 : pts.p2; // Top
  const p2 = pts.p1.y < pts.p2.y ? pts.p2 : pts.p1; // Bottom

  // Path Strings
  // A only (crescent on left)
  const pathA = `M ${p2.x} ${p2.y} A ${r} ${r} 0 1 1 ${p1.x} ${p1.y} A ${r} ${r} 0 0 0 ${p2.x} ${p2.y}`;

  // B only (crescent on right)
  const pathB = `M ${p1.x} ${p1.y} A ${r} ${r} 0 1 1 ${p2.x} ${p2.y} A ${r} ${r} 0 0 0 ${p1.x} ${p1.y}`;

  // AB intersection (lens in middle)
  const pathAB = `M ${p1.x} ${p1.y} A ${r} ${r} 0 0 1 ${p2.x} ${p2.y} A ${r} ${r} 0 0 1 ${p1.x} ${p1.y}`;

  // Label placement centers
  // Center of A only is shifted left
  const labelDist = d * 0.75;
  const posA: Point = { x: cx - labelDist, y: cy };
  const posB: Point = { x: cx + labelDist, y: cy };
  const posAB: Point = { x: cx, y: cy };

  return [
    { id: 'A', path: pathA, labelPosition: posA, label: resolveRegionLabel('A', regionLabels, DEFAULT_LABELS_2), value: data.A },
    { id: 'B', path: pathB, labelPosition: posB, label: resolveRegionLabel('B', regionLabels, DEFAULT_LABELS_2), value: data.B },
    { id: 'AB', path: pathAB, labelPosition: posAB, label: resolveRegionLabel('AB', regionLabels, DEFAULT_LABELS_2), value: data.AB },
  ];
}

/**
 * Generate SVG paths and label positions for a 3-set Venn Diagram.
 */
export function get3SetVennPaths(
  width: number,
  height: number,
  customRadius?: number,
  spacingFactor = 0.5,
  data: Venn3Data = { A: 0, B: 0, C: 0, AB: 0, BC: 0, CA: 0, ABC: 0 },
  regionLabels: Record<string, string> = {}
): RegionPath[] {
  const cx = width / 2;
  const cy = height / 2;

  const r = customRadius || Math.min(width, height) * 0.25;
  // dCtr is distance from triangle center to each circle center
  const dCtr = r * spacingFactor;

  // Let circle centers form an equilateral triangle pointing upwards.
  const cA: Circle = { x: cx, y: cy - dCtr, r };
  const cB: Circle = { x: cx - dCtr * Math.cos(Math.PI / 6), y: cy + dCtr * Math.sin(Math.PI / 6), r };
  const cC: Circle = { x: cx + dCtr * Math.cos(Math.PI / 6), y: cy + dCtr * Math.sin(Math.PI / 6), r };

  // Calculate inner/outer intersections
  // AB: cA & cB relative to cC
  const { inner: iAB_in, outer: iAB_out } = getIntersectionsWithReference(cA, cB, cC);
  // BC: cB & cC relative to cA
  const { inner: iBC_in, outer: iBC_out } = getIntersectionsWithReference(cB, cC, cA);
  // CA: cC & cA relative to cB
  const { inner: iCA_in, outer: iCA_out } = getIntersectionsWithReference(cC, cA, cB);

  // 1. Central Intersection (ABC)
  const pathABC = `M ${iCA_in.x} ${iCA_in.y} A ${r} ${r} 0 0 1 ${iAB_in.x} ${iAB_in.y} A ${r} ${r} 0 0 0 ${iBC_in.x} ${iBC_in.y} A ${r} ${r} 0 0 0 ${iCA_in.x} ${iCA_in.y}`;

  // 2. Dual Intersections (AB, BC, CA excluding center)
  const pathAB = `M ${iAB_out.x} ${iAB_out.y} A ${r} ${r} 0 0 1 ${iCA_in.x} ${iCA_in.y} A ${r} ${r} 0 0 1 ${iBC_in.x} ${iBC_in.y} A ${r} ${r} 0 0 0 ${iAB_out.x} ${iAB_out.y}`;
  const pathBC = `M ${iBC_out.x} ${iBC_out.y} A ${r} ${r} 0 0 0 ${iAB_in.x} ${iAB_in.y} A ${r} ${r} 0 0 1 ${iCA_in.x} ${iCA_in.y} A ${r} ${r} 0 0 0 ${iBC_out.x} ${iBC_out.y}`;
  const pathCA = `M ${iCA_out.x} ${iCA_out.y} A ${r} ${r} 0 0 0 ${iBC_in.x} ${iBC_in.y} A ${r} ${r} 0 0 1 ${iAB_in.x} ${iAB_in.y} A ${r} ${r} 0 0 0 ${iCA_out.x} ${iCA_out.y}`;

  // 3. Single Set Regions (A, B, C only)
  const pathA = `M ${iAB_out.x} ${iAB_out.y} A ${r} ${r} 0 1 1 ${iCA_out.x} ${iCA_out.y} A ${r} ${r} 0 0 0 ${iBC_in.x} ${iBC_in.y} A ${r} ${r} 0 0 0 ${iAB_out.x} ${iAB_out.y}`;
  const pathB = `M ${iBC_out.x} ${iBC_out.y} A ${r} ${r} 0 1 1 ${iAB_out.x} ${iAB_out.y} A ${r} ${r} 0 0 0 ${iCA_in.x} ${iCA_in.y} A ${r} ${r} 0 0 0 ${iBC_out.x} ${iBC_out.y}`;
  const pathC = `M ${iCA_out.x} ${iCA_out.y} A ${r} ${r} 0 1 1 ${iBC_out.x} ${iBC_out.y} A ${r} ${r} 0 0 0 ${iAB_in.x} ${iAB_in.y} A ${r} ${r} 0 0 0 ${iCA_out.x} ${iCA_out.y}`;

  // Label placement centered in the original upward-pointing layout.
  const singleDist = dCtr * 1.5 + r * 0.2;
  const posA: Point = { x: cx, y: cy - singleDist };
  const posB: Point = {
    x: cx - singleDist * Math.cos(Math.PI / 6),
    y: cy + singleDist * Math.sin(Math.PI / 6),
  };
  const posC: Point = {
    x: cx + singleDist * Math.cos(Math.PI / 6),
    y: cy + singleDist * Math.sin(Math.PI / 6),
  };

  // Pair intersections are narrow outer lenses, so their visual centroids sit
  // farther from the diagram center than the circle-center offsets.
  const dualDist = dCtr * 1.43;
  const posBC: Point = { x: cx, y: cy + dualDist };
  const posCA: Point = {
    x: cx + dualDist * Math.cos(Math.PI / 6),
    y: cy - dualDist * Math.sin(Math.PI / 6),
  };
  const posAB: Point = {
    x: cx - dualDist * Math.cos(Math.PI / 6),
    y: cy - dualDist * Math.sin(Math.PI / 6),
  };

  // Central intersection is at the exact center
  const posABC: Point = { x: cx, y: cy };

  return [
    { id: 'A', path: pathA, labelPosition: posA, label: resolveRegionLabel('A', regionLabels, DEFAULT_LABELS_3), value: data.A },
    { id: 'B', path: pathB, labelPosition: posB, label: resolveRegionLabel('B', regionLabels, DEFAULT_LABELS_3), value: data.B },
    { id: 'C', path: pathC, labelPosition: posC, label: resolveRegionLabel('C', regionLabels, DEFAULT_LABELS_3), value: data.C },
    { id: 'AB', path: pathAB, labelPosition: posAB, label: resolveRegionLabel('AB', regionLabels, DEFAULT_LABELS_3), value: data.AB },
    { id: 'BC', path: pathBC, labelPosition: posBC, label: resolveRegionLabel('BC', regionLabels, DEFAULT_LABELS_3), value: data.BC },
    { id: 'CA', path: pathCA, labelPosition: posCA, label: resolveRegionLabel('CA', regionLabels, DEFAULT_LABELS_3), value: data.CA },
    { id: 'ABC', path: pathABC, labelPosition: posABC, label: resolveRegionLabel('ABC', regionLabels, DEFAULT_LABELS_3), value: data.ABC },
  ];
}

/**
 * Generate 3-set regions with SVG clip paths. Unlike hand-built path segments,
 * this partitions the three circles without leaving unpainted gaps between
 * adjacent intersections.
 */
export function get3SetVennMaskedPaths(
  width: number,
  height: number,
  customRadius?: number,
  spacingFactor = 0.5,
  data: Venn3Data = { A: 0, B: 0, C: 0, AB: 0, BC: 0, CA: 0, ABC: 0 },
  regionLabels: Record<string, string> = {}
): { regions: RegionPath[]; basePaths: Record<string, string> } {
  const cx = width / 2;
  const cy = height / 2;
  const r = customRadius || Math.min(width, height) * 0.25;
  const dCtr = r * spacingFactor;
  const circles: Record<string, Circle> = {
    A: { x: cx, y: cy - dCtr, r },
    B: { x: cx - dCtr * Math.cos(Math.PI / 6), y: cy + dCtr * Math.sin(Math.PI / 6), r },
    C: { x: cx + dCtr * Math.cos(Math.PI / 6), y: cy + dCtr * Math.sin(Math.PI / 6), r },
  };
  const circlePath = (circle: Circle) =>
    `M ${circle.x - circle.r} ${circle.y} A ${circle.r} ${circle.r} 0 1 0 ${circle.x + circle.r} ${circle.y} A ${circle.r} ${circle.r} 0 1 0 ${circle.x - circle.r} ${circle.y}`;
  const basePaths = Object.fromEntries(
    Object.entries(circles).map(([id, circle]) => [id, circlePath(circle)])
  );
  const allSets = ['A', 'B', 'C'];

  return {
    basePaths,
    regions: get3SetVennPaths(width, height, customRadius, spacingFactor, data, regionLabels)
      .map((region) => {
        const sets = region.id.split('');
        return {
          ...region,
          path: '',
          isMasked: true,
          baseId: sets[0],
          clipIds: sets.slice(1),
          maskIds: allSets.filter((set) => !sets.includes(set)),
        };
      }),
  };
}

/**
 * Returns a <path d="..."> string for a rotated ellipse.
 */
export function getEllipsePath(cx: number, cy: number, rx: number, ry: number, rotDeg: number): string {
  // Convert rotation to radians for exact point calculation (not strictly necessary for SVG A command)
  const rad = (rotDeg * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);

  // We need a start point and end point. Let's use the left and right extremities in local space
  const x1 = cx - rx * cos;
  const y1 = cy - rx * sin;
  const x2 = cx + rx * cos;
  const y2 = cy + rx * sin;

  return `M ${x1} ${y1} A ${rx} ${ry} ${rotDeg} 1 1 ${x2} ${y2} A ${rx} ${ry} ${rotDeg} 1 1 ${x1} ${y1}`;
}

/**
 * Generate logical regions for a 4-set Venn Diagram using ellipses.
 * Paths are returned as empty; rendering relies on masking/clipping via isMasked property.
 */
export function get4SetVennPaths(
  width: number,
  height: number,
  data: any = {},
  regionLabels: Record<string, string> = {}
): { regions: RegionPath[]; basePaths: Record<string, string> } {
  const cx = width / 2;
  const cy = height / 2;
  const scale = Math.min(width, height) / 400;

  // Exact layout without bottom slivers
  const rx = 120 * scale;
  const ry = 60 * scale;

  // A: Green (bottom-left), B: Red (bottom-right)
  // C: Yellow (top-left), D: Blue (top-right)
  const basePaths: Record<string, string> = {
    A: getEllipsePath(cx - 64 * scale, cy + 20 * scale, rx, ry, 50),
    B: getEllipsePath(cx + 64 * scale, cy + 20 * scale, rx, ry, -50),
    C: getEllipsePath(cx - 12 * scale, cy - 20 * scale, rx, ry, 50),
    D: getEllipsePath(cx + 12 * scale, cy - 20 * scale, rx, ry, -50),
  };

  const getPos = (rxOff: number, ryOff: number): Point => ({
    x: cx + rxOff * scale,
    y: cy + ryOff * scale,
  });

  const regions: RegionPath[] = [];
  for (const id of REGION_IDS_4) {
    const setsIn = id.split('');
    const setsOut = ['A', 'B', 'C', 'D'].filter((s) => !setsIn.includes(s));
    
    // Centered label positions for rx=120, cx=64 layout
    let pos: Point = { x: cx, y: cy };
    switch (id) {
      case 'A': pos = getPos(-110, 20); break;
      case 'B': pos = getPos(110, 20); break;
      case 'C': pos = getPos(-50, -80); break;
      case 'D': pos = getPos(50, -80); break;
      
      case 'AB': pos = getPos(0, 95); break;
      case 'CD': pos = getPos(0, -60); break;
      
      case 'AC': pos = getPos(-80, -20); break;
      case 'BD': pos = getPos(80, -20); break;
      
      case 'AD': pos = getPos(-45, 55); break;
      case 'BC': pos = getPos(45, 55); break;
      
      case 'ABC': pos = getPos(-25, 60); break;
      case 'ABD': pos = getPos(25, 60); break;
      
      case 'ACD': pos = getPos(-30, -10); break;
      case 'BCD': pos = getPos(30, -10); break;
      
      case 'ABCD': pos = getPos(0, 42); break;
      default: break;
    }

    regions.push({
      id,
      path: '',
      labelPosition: pos,
      label: resolveRegionLabel(id, regionLabels, DEFAULT_LABELS_4),
      value: data[id] || 0,
      isMasked: true,
      baseId: setsIn[0],
      clipIds: setsIn.slice(1),
      maskIds: setsOut,
    });
  }

  return { regions, basePaths };
}

/**
 * Generate logical regions for a 5-set Venn Diagram using ellipses rotated symmetrically.
 */
export function get5SetVennPaths(
  width: number,
  height: number,
  data: any = {},
  regionLabels: Record<string, string> = {}
): { regions: RegionPath[]; basePaths: Record<string, string> } {
  const cx = width / 2;
  const cy = height / 2;
  const scale = Math.min(width, height) / 400;

  // Parameters for 5 congruent ellipses forming a pentagram pattern
  const rx = 150 * scale;
  const ry = 80 * scale;
  const d = 35 * scale;
  // Add a slight counter-clockwise rotation to match the reference "turn towards little bit left"
  const rotationOffset = -15; // distance of ellipse center from (cx, cy)

  const basePaths: Record<string, string> = {};
  const labels = ['A', 'B', 'C', 'D', 'E'];
  const posMap: Record<string, Point> = {};

  for (let i = 0; i < 5; i++) {
    // Angle in radians (A starts at top: -90 deg or -PI/2)
    const angleRad = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
    const angleDeg = (-90 + i * 72);
    // Ellipse center offset
    const ecx = cx + d * Math.cos(angleRad);
    const ecy = cy + d * Math.sin(angleRad);
    
    // Rotation of the ellipse is tangent to the radius vector (angleDeg + 90)
    // Actually the standard 5 set ellipse diagram has the ellipse semi-major axis radial (angleDeg).
    // Plus the rotationOffset to match the reference diagram's tilt.
    basePaths[labels[i]] = getEllipsePath(ecx, ecy, rx, ry, angleDeg + rotationOffset);

    // Approximate center of each single region for labels (further out)
    const lblD = 150 * scale;
    posMap[labels[i]] = {
      x: cx + lblD * Math.cos(angleRad),
      y: cy + lblD * Math.sin(angleRad),
    };
  }

  // For 5 sets, there are 31 regions. We calculate angles based on unit vectors and use structural distances.
  const getPosForRegion = (sets: string[]) => {
    const exactPositions: Record<string, {dist: number, angleDeg: number}> = {
      "A": { dist: 136.0, angleDeg: -100.6 },
      "B": { dist: 136.1, angleDeg: -28.6 },
      "AD": { dist: 101.3, angleDeg: -86.9 },
      "AB": { dist: 107.9, angleDeg: -55.1 },
      "ABD": { dist: 96.6, angleDeg: -65.0 },
      "AE": { dist: 108.4, angleDeg: -127.6 },
      "ADE": { dist: 87.8, angleDeg: -102.7 },
      "E": { dist: 136.1, angleDeg: -172.6 },
      "ABDE": { dist: 76.4, angleDeg: -59.4 },
      "ACE": { dist: 96.6, angleDeg: -137.0 },
      "ACDE": { dist: 76.4, angleDeg: -131.4 },
      "ABCDE": { dist: 0.0, angleDeg: -147.2 },
      "CE": { dist: 101.3, angleDeg: -159.0 },
      "ABE": { dist: 87.7, angleDeg: -30.7 },
      "BE": { dist: 101.4, angleDeg: -15.0 },
      "ABCE": { dist: 76.4, angleDeg: 12.5 },
      "CDE": { dist: 87.8, angleDeg: -174.9 },
      "BCE": { dist: 96.6, angleDeg: 6.9 },
      "BCDE": { dist: 76.3, angleDeg: 156.5 },
      "DE": { dist: 107.8, angleDeg: 160.7 },
      "BC": { dist: 107.8, angleDeg: 16.7 },
      "BDE": { dist: 96.4, angleDeg: 150.9 },
      "C": { dist: 136.0, angleDeg: 43.4 },
      "ABC": { dist: 87.7, angleDeg: 41.5 },
      "D": { dist: 136.0, angleDeg: 115.4 },
      "AC": { dist: 101.3, angleDeg: 57.0 },
      "BD": { dist: 101.4, angleDeg: 128.9 },
      "ABCD": { dist: 76.4, angleDeg: 84.8 },
      "BCD": { dist: 87.6, angleDeg: 113.7 },
      "ACD": { dist: 96.5, angleDeg: 78.8 },
      "CD": { dist: 107.8, angleDeg: 88.7 },
    };

    const id = [...sets].sort().join('');
    const pos = exactPositions[id];
    if (pos) {
      let d = pos.dist;
      // Adjust radially to prevent text overlapping across narrow region boundaries
      if (sets.length === 4) {
        d += 0; // Keep 4-sets exactly at their centroids
      } else if (sets.length === 3) {
        d += 12;  // Push 3-sets outwards
      } else if (sets.length === 2) {
        d += 20; // Push 2-sets further outwards
      } else if (sets.length === 1) {
        d += 25; // Push 1-sets furthest outwards
      }

      const angle = pos.angleDeg * Math.PI / 180;
      return {
        x: cx + d * scale * Math.cos(angle),
        y: cy + d * scale * Math.sin(angle),
      };
    }
    return { x: cx, y: cy };
  };

  const regions: RegionPath[] = [];
  for (const id of REGION_IDS_5) {
    const setsIn = id.split('');
    const setsOut = labels.filter(s => !setsIn.includes(s));
    
    regions.push({
      id,
      path: '',
      labelPosition: getPosForRegion(setsIn),
      label: resolveRegionLabel(id, regionLabels, DEFAULT_LABELS_5),
      value: data[id] || 0,
      isMasked: true,
      baseId: setsIn[0],
      clipIds: setsIn.slice(1),
      maskIds: setsOut,
    });
  }

  return { regions, basePaths };
}

/**
 * Helper to resolve VennTheme object based on user options
 */
export function resolveTheme(themeInput: string | VennTheme): VennTheme {
  if (typeof themeInput === 'string') {
    return THEMES[themeInput] || THEMES.classic;
  }
  return { ...THEMES.classic, ...themeInput };
}
