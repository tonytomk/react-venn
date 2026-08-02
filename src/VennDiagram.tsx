import React, { useState, useRef, useMemo } from 'react';
import {
  VennDiagramProps,
  VennRegionInfo,
  Venn2Data,
  Venn3Data,
  Venn4Data,
} from './types';
import {
  get2SetVennPaths,
  get3SetVennPaths,
  get4SetVennPaths,
  resolveTheme,
  parseVennDataItems,
  RegionPath,
} from './utils';
import './styles.css';

export const VennDiagram: React.FC<VennDiagramProps> = ({
  setsCount = 2,
  data,
  theme = 'classic',
  colors,
  width = 400,
  height = 400,
  radius,
  spacing,
  fillOpacity = 0.65,
  hoverOpacity = 0.85,
  strokeWidth = 2,
  strokeColor,
  hoverStrokeColor,
  showLabels = true,
  showValues = true,
  showTooltip = true,
  valueFormat,
  renderLabel,
  renderTooltip,
  animated = true,
  animationDuration = 200,
  fontSize = 13,
  labelStyle,
  valueStyle,
  onRegionClick,
  onRegionHover,
  className = '',
  style,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const resolvedTheme = useMemo(() => resolveTheme(theme), [theme]);
  const isSupported = setsCount === 2 || setsCount === 3 || setsCount === 4;

  // Track hover state for tooltips
  const [hoveredRegion, setHoveredRegion] = useState<RegionPath | null>(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });

  // Parse array data into internal values and region labels
  const { values, regionLabels } = useMemo(() => {
    if (isSupported) {
      return parseVennDataItems(data, setsCount as 2 | 3 | 4);
    }
    return { values: { A: 0, B: 0, AB: 0 } as Venn2Data, regionLabels: {} };
  }, [data, setsCount, isSupported]);

  // Numeric SVG dimensions
  const svgWidth = typeof width === 'number' ? width : 400;
  const svgHeight = typeof height === 'number' ? height : 400;

  // Total value for percentage calculations
  const totalValue = useMemo(() => {
    if (setsCount === 2) {
      const d = values as Venn2Data;
      return (d.A || 0) + (d.B || 0) + (d.AB || 0);
    } else if (setsCount === 3) {
      const d = values as Venn3Data;
      return (
        (d.A || 0) + (d.B || 0) + (d.C || 0) +
        (d.AB || 0) + (d.BC || 0) + (d.CA || 0) +
        (d.ABC || 0)
      );
    } else if (setsCount === 4) {
      const d = values as Venn4Data;
      return (
        (d.A || 0) + (d.B || 0) + (d.C || 0) + (d.D || 0) +
        (d.AB || 0) + (d.AC || 0) + (d.AD || 0) + (d.BC || 0) + (d.BD || 0) + (d.CD || 0) +
        (d.ABC || 0) + (d.ABD || 0) + (d.ACD || 0) + (d.BCD || 0) +
        (d.ABCD || 0)
      );
    }
    return 0;
  }, [values, setsCount]);

  // Generate SVG paths
  const { regions, basePaths } = useMemo(() => {
    if (setsCount === 2) {
      return {
        regions: get2SetVennPaths(
          svgWidth,
          svgHeight,
          radius,
          spacing ?? 0.55,
          values as Venn2Data,
          regionLabels
        ),
        basePaths: {},
      };
    }
    if (setsCount === 3) {
      return {
        regions: get3SetVennPaths(
          svgWidth,
          svgHeight,
          radius,
          spacing ?? 0.5,
          values as Venn3Data,
          regionLabels
        ),
        basePaths: {},
      };
    }
    if (setsCount === 4) {
      return get4SetVennPaths(
        svgWidth,
        svgHeight,
        values,
        regionLabels
      );
    }
    return { regions: [], basePaths: {} };
  }, [setsCount, svgWidth, svgHeight, radius, spacing, values, regionLabels]);

  const hoveredRegionInfo = useMemo((): VennRegionInfo | null => {
    if (!hoveredRegion || !isSupported) return null;
    const pct = totalValue > 0 ? (hoveredRegion.value / totalValue) * 100 : 0;
    const id = hoveredRegion.id;
    let color = '#cbd5e1';
    if (colors) {
      const override = colors[id as keyof typeof colors];
      if (override) color = override;
    } else {
      color = (resolvedTheme[id as keyof typeof resolvedTheme] as string) || '#cbd5e1';
    }
    return {
      id,
      label: hoveredRegion.label,
      value: hoveredRegion.value,
      percentage: Math.round(pct * 10) / 10,
      color,
    };
  }, [hoveredRegion, totalValue, resolvedTheme, colors, isSupported]);

  // Unsupported sets count — render graceful fallback
  if (!isSupported) {
    return (
      <div
        className={`react-venn-container react-venn-unsupported ${className}`}
        style={{
          width: typeof width === 'number' ? `${width}px` : width,
          height: typeof height === 'number' ? `${height}px` : height,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
          gap: '12px',
          ...style,
        }}
      >
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
          <circle cx="24" cy="24" r="22" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 3" />
          <text x="24" y="29" textAnchor="middle" fontSize="20" fill="#94a3b8">?</text>
        </svg>
        <p className="react-venn-unsupported-text">
          <strong>{setsCount}-set</strong> Venn diagrams are not currently supported.
        </p>
        <p className="react-venn-unsupported-sub">
          Only <strong>2-set</strong>, <strong>3-set</strong>, and <strong>4-set</strong> diagrams are available.
        </p>
      </div>
    );
  }

  // Effective stroke colours (prop shorthand wins over theme)
  const effectiveStroke = strokeColor ?? resolvedTheme.stroke ?? '#ffffff';
  const effectiveHoverStroke = hoverStrokeColor ?? resolvedTheme.hoverStroke ?? '#1e293b';

  /**
   * Resolve fill colour for a region:
   * 1. Per-region `colors` override (hex)
   * 2. Active theme color
   * 3. Fallback slate
   */
  const getRegionColor = (id: string): string => {
    if (colors) {
      const override = colors[id as keyof typeof colors];
      if (override) return override;
    }
    const colorKey = id as keyof typeof resolvedTheme;
    return (resolvedTheme[colorKey] as string) || '#cbd5e1';
  };

  // Format a value for display
  const formatValue = (value: number, id: string): string => {
    if (valueFormat) return valueFormat(value, id);
    return String(value);
  };

  // Build region info object
  const getRegionInfo = (region: RegionPath): VennRegionInfo => {
    const pct = totalValue > 0 ? (region.value / totalValue) * 100 : 0;
    return {
      id: region.id,
      label: region.label,
      value: region.value,
      percentage: Math.round(pct * 10) / 10,
      color: getRegionColor(region.id),
    };
  };

  // Hover handlers
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setTooltipPos({ x: e.clientX - rect.left + 12, y: e.clientY - rect.top + 12 });
  };

  const handleMouseEnter = (region: RegionPath) => {
    setHoveredRegion(region);
    if (onRegionHover) onRegionHover(getRegionInfo(region));
  };

  const handleMouseLeave = () => {
    setHoveredRegion(null);
    if (onRegionHover) onRegionHover(null);
  };

  const handleClick = (region: RegionPath) => {
    if (onRegionClick) onRegionClick(getRegionInfo(region));
  };

  // CSS transition string
  const transition = animated
    ? `fill-opacity ${animationDuration}ms ease, stroke ${animationDuration}ms ease`
    : undefined;

  return (
    <div
      ref={containerRef}
      className={`react-venn-container ${className}`}
      style={{
        width: typeof width === 'number' ? `${width}px` : width,
        height: typeof height === 'number' ? `${height}px` : height,
        ...style,
      }}
    >
      <svg
        className="react-venn-svg"
        viewBox={`0 0 ${svgWidth} ${svgHeight}`}
        width="100%"
        height="100%"
      >
        {/* Defs for masks and clip paths (used for 4-set rendering) */}
        {setsCount === 4 && (
          <defs>
            {['A', 'B', 'C', 'D'].map((id) => (
              <React.Fragment key={`clips-${id}`}>
                <clipPath id={`clip-base-${id}`}>
                  <path d={basePaths[id]} />
                </clipPath>
                <clipPath id={`not-${id}`}>
                  <path d={`M -1000 -1000 H 3000 V 3000 H -1000 Z ${basePaths[id]}`} clipRule="evenodd" />
                </clipPath>
              </React.Fragment>
            ))}
          </defs>
        )}

        {/* Region filled paths */}
        {regions.map((region) => {
          const color = getRegionColor(region.id);
          const isHovered = hoveredRegion?.id === region.id;
          
          const pathD = region.isMasked && region.baseId ? basePaths[region.baseId] : region.path;

          let element = (
            <path
              d={pathD}
              fill={color}
              fillOpacity={isHovered ? hoverOpacity : fillOpacity}
              stroke={isHovered ? effectiveHoverStroke : effectiveStroke}
              strokeWidth={strokeWidth}
              style={{ transition }}
              className="react-venn-region"
              onMouseEnter={() => handleMouseEnter(region)}
              onMouseLeave={handleMouseLeave}
              onMouseMove={handleMouseMove}
              onClick={() => handleClick(region)}
            />
          );

          if (region.isMasked) {
            if (region.clipIds) {
              region.clipIds.forEach(clipId => {
                element = <g key={`clip-${clipId}`} clipPath={`url(#clip-base-${clipId})`}>{element}</g>;
              });
            }
            if (region.maskIds) {
              region.maskIds.forEach(maskId => {
                element = <g key={`mask-${maskId}`} clipPath={`url(#not-${maskId})`}>{element}</g>;
              });
            }
          }

          return (
            <React.Fragment key={region.id}>
              {element}
            </React.Fragment>
          );
        })}

        {/* Labels / values */}
        {regions.map((region) => {
          const isHovered = hoveredRegion?.id === region.id;
          const pos = region.labelPosition;
          const regionInfo = getRegionInfo(region);

          // Consumer-provided custom renderer
          if (renderLabel) {
            return (
              <foreignObject
                key={`label-${region.id}`}
                x={pos.x - 50}
                y={pos.y - 20}
                width={100}
                height={40}
                style={{ overflow: 'visible', pointerEvents: 'none' }}
              >
                {renderLabel(regionInfo)}
              </foreignObject>
            );
          }

          const hasLabel = showLabels && region.label;
          const hasValue = showValues && region.value !== undefined;

          if (!hasLabel && !hasValue) return null;

          const textColor = isHovered ? effectiveHoverStroke : (resolvedTheme.text ?? '#1e293b');
          const valColor = resolvedTheme.valueText ?? '#475569';

          return (
            <g
              key={`text-${region.id}`}
              className="react-venn-text-group"
            >
              {hasLabel && hasValue ? (
                <>
                  <text
                    x={pos.x}
                    y={pos.y - 7}
                    className="react-venn-label"
                    fontSize={fontSize}
                    fill={textColor}
                    style={labelStyle}
                  >
                    {region.label}
                  </text>
                  <text
                    x={pos.x}
                    y={pos.y + fontSize + 1}
                    className="react-venn-value"
                    fontSize={fontSize - 1}
                    fill={valColor}
                    style={valueStyle}
                  >
                    {formatValue(region.value, region.id)}
                  </text>
                </>
              ) : hasLabel ? (
                <text
                  x={pos.x}
                  y={pos.y}
                  className="react-venn-label"
                  fontSize={fontSize}
                  fill={textColor}
                  style={labelStyle}
                >
                  {region.label}
                </text>
              ) : (
                <text
                  x={pos.x}
                  y={pos.y}
                  className="react-venn-value"
                  fontSize={fontSize - 1}
                  fill={valColor}
                  style={valueStyle}
                >
                  {formatValue(region.value, region.id)}
                </text>
              )}
            </g>
          );
        })}
      </svg>

      {/* Tooltip */}
      {showTooltip && hoveredRegionInfo && (
        <div
          className="react-venn-tooltip visible"
          style={{
            left: `${tooltipPos.x}px`,
            top: `${tooltipPos.y}px`,
            backgroundColor: resolvedTheme.tooltipBg,
            color: resolvedTheme.tooltipText,
            border: `1px solid ${resolvedTheme.tooltipBorder}`,
          }}
        >
          {renderTooltip ? (
            renderTooltip(hoveredRegionInfo)
          ) : (
            <>
              <div className="react-venn-tooltip-title">{hoveredRegionInfo.label}</div>
              <div className="react-venn-tooltip-row">
                <span>Value:</span>
                <span className="react-venn-tooltip-value">
                  {formatValue(hoveredRegionInfo.value, hoveredRegionInfo.id)}
                </span>
              </div>
              <div className="react-venn-tooltip-row">
                <span>Percentage:</span>
                <span className="react-venn-tooltip-percent">{hoveredRegionInfo.percentage}%</span>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};
