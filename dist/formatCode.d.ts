import { VennDiagramProps } from './types';
/** Default prop values used by VennDiagram and code export. */
export declare const VENN_DIAGRAM_DEFAULTS: {
    setsCount: 2;
    theme: "classic";
    width: number;
    height: number;
    fillOpacity: number;
    hoverOpacity: number;
    strokeWidth: number;
    strokeColor: string;
    hoverStrokeColor: string;
    showLabels: boolean;
    showValues: boolean;
    showTooltip: boolean;
    animated: boolean;
    animationDuration: number;
    fontSize: number;
    spacing2: number;
    spacing3: number;
};
/** Props that can be turned into copy-paste JSX. Callbacks and render props are excluded. */
export type VennDiagramCodeProps = Pick<VennDiagramProps, 'setsCount' | 'data' | 'theme' | 'colors' | 'width' | 'height' | 'radius' | 'spacing' | 'fillOpacity' | 'hoverOpacity' | 'strokeWidth' | 'strokeColor' | 'hoverStrokeColor' | 'showLabels' | 'showValues' | 'showTooltip' | 'animated' | 'animationDuration' | 'fontSize' | 'className'>;
export interface FormatVennDiagramCodeOptions {
    /** Include import statements. @default true */
    includeImports?: boolean;
    /** Package name used in import paths. @default 'react-venn' */
    packageName?: string;
    /** Include the CSS import. @default true when includeImports is true */
    includeStyles?: boolean;
    /** Emit a valueFormat prop placeholder. @default false */
    includeValueFormat?: boolean;
    /** Placeholder expression for valueFormat. @default '(v) => /* your formatter *\/' */
    valueFormatPlaceholder?: string;
    /** Indentation for props inside the JSX tag. @default '  ' */
    indent?: string;
}
/**
 * Formats VennDiagram props as copy-paste React JSX.
 * Omits props that match library defaults.
 */
export declare function formatVennDiagramCode(props: VennDiagramCodeProps, options?: FormatVennDiagramCodeOptions): string;
