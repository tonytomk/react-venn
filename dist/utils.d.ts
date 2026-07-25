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
/**
 * Converts a sets array to a region id (e.g. ['A', 'B'] → 'AB').
 */
export declare function setsToRegionId(sets: string[]): string;
/**
 * Parses array-based Venn data into internal region values and label map.
 */
export declare function parseVennDataItems(items: VennDataItem[], setsCount: 2 | 3): {
    values: Venn2Data | Venn3Data;
    regionLabels: Record<string, string>;
};
export declare const THEMES: Record<string, VennTheme>;
/**
 * Calculates the intersection points of two circles.
 */
export declare function getCircleIntersections(c1: Circle, c2: Circle): {
    p1: Point;
    p2: Point;
} | null;
/**
 * Helper to classify two intersections between c1 and c2
 * as 'inner' (closer to refPoint) and 'outer' (further from refPoint).
 */
export declare function getIntersectionsWithReference(c1: Circle, c2: Circle, refPoint: Point): {
    inner: Point;
    outer: Point;
};
/**
 * Generate SVG paths and label positions for a 2-set Venn Diagram.
 */
export declare function get2SetVennPaths(width: number, height: number, customRadius?: number, spacingFactor?: number, data?: Venn2Data, regionLabels?: Record<string, string>): RegionPath[];
/**
 * Generate SVG paths and label positions for a 3-set Venn Diagram.
 */
export declare function get3SetVennPaths(width: number, height: number, customRadius?: number, spacingFactor?: number, data?: Venn3Data, regionLabels?: Record<string, string>): RegionPath[];
/**
 * Helper to resolve VennTheme object based on user options
 */
export declare function resolveTheme(themeInput: string | VennTheme): VennTheme;
