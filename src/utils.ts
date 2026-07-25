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
  path: string;
  labelPosition: Point;
  label: string;
  value: number;
}

const REGION_IDS_2 = ['A', 'B', 'AB'] as const;
const REGION_IDS_3 = ['A', 'B', 'C', 'AB', 'BC', 'CA', 'ABC'] as const;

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
  setsCount: 2 | 3
): { values: Venn2Data | Venn3Data; regionLabels: Record<string, string> } {
  const validRegions = setsCount === 2 ? REGION_IDS_2 : REGION_IDS_3;
  const values: Venn2Data | Venn3Data =
    setsCount === 2
      ? { A: 0, B: 0, AB: 0 }
      : { A: 0, B: 0, C: 0, AB: 0, BC: 0, CA: 0, ABC: 0 };
  const regionLabels: Record<string, string> = {};

  for (const item of items) {
    const id = setsToRegionId(item.sets);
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
    AB: '#8b5cf6', // violet
    BC: '#f97316', // orange
    CA: '#10b981', // emerald
    ABC: '#4b5563', // slate gray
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

  // Let circle centers form an equilateral triangle pointing upwards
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

  // Dynamic positioning for labels
  // Single sets lie along vectors from (cx, cy) through the circle centers
  // We place labels about 0.9 * radius away from the center of the diagram
  const singleDist = dCtr * 1.5 + r * 0.2;
  const posA: Point = { x: cx, y: cy - singleDist };
  
  // Angle for B is 150 deg (left/down)
  const posB: Point = {
    x: cx - singleDist * Math.cos(Math.PI / 6),
    y: cy + singleDist * Math.sin(Math.PI / 6),
  };
  
  // Angle for C is 30 deg (right/down)
  const posC: Point = {
    x: cx + singleDist * Math.cos(Math.PI / 6),
    y: cy + singleDist * Math.sin(Math.PI / 6),
  };

  // Dual intersections lie along the opposite directions of the three centers
  const dualDist = dCtr * 0.7;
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
 * Helper to resolve VennTheme object based on user options
 */
export function resolveTheme(themeInput: string | VennTheme): VennTheme {
  if (typeof themeInput === 'string') {
    return THEMES[themeInput] || THEMES.classic;
  }
  return { ...THEMES.classic, ...themeInput };
}
