import { default as React } from 'react';
/** Internal region values keyed by region id (e.g. A, AB, ABC). */
export type Venn2Data = {
    A: number;
    B: number;
    AB: number;
};
/** Internal region values keyed by region id (e.g. A, AB, ABC). */
export type Venn3Data = {
    A: number;
    B: number;
    C: number;
    AB: number;
    BC: number;
    CA: number;
    ABC: number;
};
/** Internal region values keyed by region id (e.g. A, AB, ABCD). */
export type Venn4Data = {
    A: number;
    B: number;
    C: number;
    D: number;
    AB: number;
    AC: number;
    AD: number;
    BC: number;
    BD: number;
    CD: number;
    ABC: number;
    ABD: number;
    ACD: number;
    BCD: number;
    ABCD: number;
};
/** Internal region values keyed by region id (e.g. A, AB, ABCDE). */
export type Venn5Data = {
    A: number;
    B: number;
    C: number;
    D: number;
    E: number;
    AB: number;
    AC: number;
    AD: number;
    AE: number;
    BC: number;
    BD: number;
    BE: number;
    CD: number;
    CE: number;
    DE: number;
    ABC: number;
    ABD: number;
    ABE: number;
    ACD: number;
    ACE: number;
    ADE: number;
    BCD: number;
    BCE: number;
    BDE: number;
    CDE: number;
    ABCD: number;
    ABCE: number;
    ABDE: number;
    ACDE: number;
    BCDE: number;
    ABCDE: number;
};
/**
 * A single Venn diagram region.
 * `name` is the display label; `sets` identifies which set(s) the region belongs to.
 */
export interface VennDataItem {
    name: string;
    sets: string[];
    value: number;
}
export interface VennTheme {
    A?: string;
    B?: string;
    C?: string;
    D?: string;
    E?: string;
    AB?: string;
    AC?: string;
    AD?: string;
    AE?: string;
    BC?: string;
    BD?: string;
    BE?: string;
    CA?: string;
    CD?: string;
    CE?: string;
    DE?: string;
    ABC?: string;
    ABD?: string;
    ABE?: string;
    ACD?: string;
    ACE?: string;
    ADE?: string;
    BCD?: string;
    BCE?: string;
    BDE?: string;
    CDE?: string;
    ABCD?: string;
    ABCE?: string;
    ABDE?: string;
    ACDE?: string;
    BCDE?: string;
    ABCDE?: string;
    stroke?: string;
    hoverStroke?: string;
    text?: string;
    valueText?: string;
    tooltipBg?: string;
    tooltipText?: string;
    tooltipBorder?: string;
}
/**
 * Per-region hex color overrides.
 * Merged on top of the active theme — only specify the regions you want to change.
 * All values must be valid hex color strings (e.g. "#7c3aed").
 */
export type VennColors = Partial<Record<'A' | 'B' | 'C' | 'D' | 'E' | 'AB' | 'AC' | 'AD' | 'AE' | 'BC' | 'BD' | 'BE' | 'CA' | 'CD' | 'CE' | 'DE' | 'ABC' | 'ABD' | 'ABE' | 'ACD' | 'ACE' | 'ADE' | 'BCD' | 'BCE' | 'BDE' | 'CDE' | 'ABCD' | 'ABCE' | 'ABDE' | 'ACDE' | 'BCDE' | 'ABCDE', string>>;
export interface VennRegionInfo {
    id: string;
    label: string;
    value: number;
    percentage: number;
    color: string;
}
export interface VennDiagramProps {
    /**
     * Number of sets to display.
     * Currently 2, 3, 4, and 5 are supported.
     * Passing any other value will render a "not supported" message.
     * @default 2
     */
    setsCount?: 2 | 3 | 4 | 5 | number;
    /**
     * Region data as an array of items. Each item's `name` is the display label,
     * `sets` identifies the region (e.g. `['A']`, `['A', 'B']`), and `value` is the count.
     * @example
     * [
     *   { name: 'React', sets: ['A'], value: 12 },
     *   { name: 'TypeScript', sets: ['B'], value: 15 },
     *   { name: 'React & TypeScript', sets: ['A', 'B'], value: 4 },
     * ]
     */
    data: VennDataItem[];
    /**
     * Preset theme name or full custom VennTheme object.
     * @default 'classic'
     */
    theme?: 'classic' | 'pastel' | 'dark' | 'sunset' | 'emerald' | VennTheme;
    /**
     * Per-region hex color overrides applied on top of the active theme.
     * Only specify the regions you want to change; the rest fall back to theme defaults.
     * @example { AB: '#7c3aed', ABC: '#f43f5e' }
     */
    colors?: VennColors;
    /**
     * Custom width of the SVG container. Can be a number (pixels) or CSS string (e.g. "100%").
     * @default 400
     */
    width?: number | string;
    /**
     * Custom height of the SVG container. Can be a number (pixels) or CSS string (e.g. "100%").
     * @default 400
     */
    height?: number | string;
    /**
     * Circle radius in pixels. Auto-computed from width/height when omitted.
     */
    radius?: number;
    /**
     * Overlap spacing ratio.
     * - Lower → more overlap, Higher → more separation.
     * - 2-set range [0.1, 0.9] (default 0.55)
     * - 3-set range [0.2, 0.7] (default 0.5)
     */
    spacing?: number;
    /**
     * Opacity of region fill (0–1).
     * @default 0.65
     */
    fillOpacity?: number;
    /**
     * Opacity of region fill when hovered (0–1).
     * @default 0.85
     */
    hoverOpacity?: number;
    /**
     * Stroke width of region boundaries in pixels.
     * @default 2
     */
    strokeWidth?: number;
    /**
     * Stroke color override. Shorthand for setting theme.stroke without a full custom theme.
     */
    strokeColor?: string;
    /**
     * Hover stroke color override. Shorthand for setting theme.hoverStroke.
     */
    hoverStrokeColor?: string;
    /**
     * Show set name labels inside regions.
     * @default true
     */
    showLabels?: boolean;
    /**
     * Show numeric values inside regions.
     * @default true
     */
    showValues?: boolean;
    /**
     * Show a tooltip on region hover.
     * @default true
     */
    showTooltip?: boolean;
    /**
     * Custom formatter for region values.
     * @param value - the raw numeric value
     * @param regionId - the region key (e.g. 'A', 'AB', 'ABC')
     * @returns formatted string to display
     * @example valueFormat={(v) => v.toLocaleString()}
     */
    valueFormat?: (value: number, regionId: string) => string;
    /**
     * Custom label renderer called for each region instead of the built-in text.
     * Receives the region info; return any React node.
     */
    renderLabel?: (region: VennRegionInfo) => React.ReactNode;
    /**
     * Custom tooltip renderer. When provided, replaces the default tooltip popup entirely.
     */
    renderTooltip?: (region: VennRegionInfo) => React.ReactNode;
    /**
     * Enable smooth CSS transitions on fill changes and hover states.
     * @default true
     */
    animated?: boolean;
    /**
     * Duration of fill/opacity CSS transitions in milliseconds.
     * Only applies when animated is true.
     * @default 200
     */
    animationDuration?: number;
    /**
     * Base font size in pixels for all SVG text.
     * @default 13
     */
    fontSize?: number;
    /**
     * Additional CSS styles applied to set-name label text elements.
     */
    labelStyle?: React.CSSProperties;
    /**
     * Additional CSS styles applied to value text elements.
     */
    valueStyle?: React.CSSProperties;
    /**
     * Callback fired when a region is clicked.
     */
    onRegionClick?: (region: VennRegionInfo) => void;
    /**
     * Callback fired when hovering over a region (null when leaving).
     */
    onRegionHover?: (region: VennRegionInfo | null) => void;
    /**
     * Custom CSS class name for the wrapper div.
     */
    className?: string;
    /**
     * Inline styles for the wrapper div.
     */
    style?: React.CSSProperties;
}
