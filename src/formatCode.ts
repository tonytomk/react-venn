import { VennDataItem, VennDiagramProps } from './types';

/** Default prop values used by VennDiagram and code export. */
export const VENN_DIAGRAM_DEFAULTS = {
  setsCount: 2 as const,
  theme: 'classic' as const,
  width: 400,
  height: 400,
  fillOpacity: 0.65,
  hoverOpacity: 0.85,
  strokeWidth: 2,
  strokeColor: '#ffffff',
  hoverStrokeColor: '#1e293b',
  showLabels: true,
  showValues: true,
  showTooltip: true,
  animated: true,
  animationDuration: 200,
  fontSize: 13,
  spacing2: 0.55,
  spacing3: 0.5,
};

/** Props that can be turned into copy-paste JSX. Callbacks and render props are excluded. */
export type VennDiagramCodeProps = Pick<
  VennDiagramProps,
  | 'setsCount'
  | 'data'
  | 'theme'
  | 'colors'
  | 'width'
  | 'height'
  | 'radius'
  | 'spacing'
  | 'fillOpacity'
  | 'hoverOpacity'
  | 'strokeWidth'
  | 'strokeColor'
  | 'hoverStrokeColor'
  | 'showLabels'
  | 'showValues'
  | 'showTooltip'
  | 'animated'
  | 'animationDuration'
  | 'fontSize'
  | 'className'
>;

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

function escapeJsxString(value: string): string {
  return value.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

function formatDataItem(item: VennDataItem): string {
  const sets = item.sets.map((set) => `'${set}'`).join(', ');
  return `{ name: '${escapeJsxString(item.name)}', sets: [${sets}], value: ${item.value} }`;
}

function formatData(data: VennDataItem[]): string {
  if (data.length === 0) return '[]';
  if (data.length === 1) return `[${formatDataItem(data[0])}]`;
  return `[\n${data.map((item) => `    ${formatDataItem(item)}`).join(',\n')}\n  ]`;
}

function formatColors(colors: NonNullable<VennDiagramCodeProps['colors']>): string {
  const entries = Object.entries(colors)
    .map(([key, value]) => `    ${key}: '${value}'`)
    .join(',\n');
  return `{{\n${entries}\n  }}`;
}

function defaultSpacing(setsCount: number): number {
  return setsCount === 2 ? VENN_DIAGRAM_DEFAULTS.spacing2 : VENN_DIAGRAM_DEFAULTS.spacing3;
}

/**
 * Formats VennDiagram props as copy-paste React JSX.
 * Omits props that match library defaults.
 */
export function formatVennDiagramCode(
  props: VennDiagramCodeProps,
  options: FormatVennDiagramCodeOptions = {}
): string {
  const {
    includeImports = true,
    packageName = 'react-venn',
    includeStyles = true,
    includeValueFormat = false,
    valueFormatPlaceholder = '(v) => /* your formatter */',
    indent = '  ',
  } = options;

  const setsCount = props.setsCount ?? VENN_DIAGRAM_DEFAULTS.setsCount;
  const lines: string[] = [];

  if (setsCount !== VENN_DIAGRAM_DEFAULTS.setsCount) {
    lines.push(`setsCount={${setsCount}}`);
  }

  lines.push(`data={${formatData(props.data)}}`);

  if (props.theme && props.theme !== VENN_DIAGRAM_DEFAULTS.theme && typeof props.theme === 'string') {
    lines.push(`theme="${props.theme}"`);
  }

  if (props.colors && Object.keys(props.colors).length > 0) {
    lines.push(`colors=${formatColors(props.colors)}`);
  }

  if (props.width !== undefined && props.width !== VENN_DIAGRAM_DEFAULTS.width) {
    lines.push(typeof props.width === 'number' ? `width={${props.width}}` : `width="${props.width}"`);
  }

  if (props.height !== undefined && props.height !== VENN_DIAGRAM_DEFAULTS.height) {
    lines.push(typeof props.height === 'number' ? `height={${props.height}}` : `height="${props.height}"`);
  }

  if (props.radius !== undefined) {
    lines.push(`radius={${props.radius}}`);
  }

  if (props.spacing !== undefined && props.spacing !== defaultSpacing(setsCount)) {
    lines.push(`spacing={${props.spacing.toFixed(2)}}`);
  }

  if (props.strokeWidth !== undefined && props.strokeWidth !== VENN_DIAGRAM_DEFAULTS.strokeWidth) {
    lines.push(`strokeWidth={${props.strokeWidth}}`);
  }

  if (props.fillOpacity !== undefined && props.fillOpacity !== VENN_DIAGRAM_DEFAULTS.fillOpacity) {
    lines.push(`fillOpacity={${props.fillOpacity.toFixed(2)}}`);
  }

  if (props.hoverOpacity !== undefined && props.hoverOpacity !== VENN_DIAGRAM_DEFAULTS.hoverOpacity) {
    lines.push(`hoverOpacity={${props.hoverOpacity.toFixed(2)}}`);
  }

  if (props.fontSize !== undefined && props.fontSize !== VENN_DIAGRAM_DEFAULTS.fontSize) {
    lines.push(`fontSize={${props.fontSize}}`);
  }

  if (props.strokeColor !== undefined && props.strokeColor !== VENN_DIAGRAM_DEFAULTS.strokeColor) {
    lines.push(`strokeColor="${props.strokeColor}"`);
  }

  if (
    props.hoverStrokeColor !== undefined &&
    props.hoverStrokeColor !== VENN_DIAGRAM_DEFAULTS.hoverStrokeColor
  ) {
    lines.push(`hoverStrokeColor="${props.hoverStrokeColor}"`);
  }

  if (props.showLabels === false) lines.push('showLabels={false}');
  if (props.showValues === false) lines.push('showValues={false}');
  if (props.showTooltip === false) lines.push('showTooltip={false}');
  if (props.animated === false) lines.push('animated={false}');

  if (
    props.animationDuration !== undefined &&
    props.animationDuration !== VENN_DIAGRAM_DEFAULTS.animationDuration
  ) {
    lines.push(`animationDuration={${props.animationDuration}}`);
  }

  if (props.className) {
    lines.push(`className="${escapeJsxString(props.className)}"`);
  }

  if (includeValueFormat) {
    lines.push(`valueFormat={${valueFormatPlaceholder}}`);
  }

  const jsx = `<VennDiagram\n${lines.map((line) => `${indent}${line}`).join('\n')}\n/>`;

  if (!includeImports) return jsx;

  const importLines = [`import { VennDiagram } from '${packageName}';`];
  if (includeStyles) importLines.push(`import '${packageName}/style.css';`);

  return `${importLines.join('\n')}\n\n${jsx}`;
}
