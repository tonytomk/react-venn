# react-venn

An interactive, beautiful React Venn diagram component supporting 2-set through 5-set diagrams.

## Demo

- **Live Demo**: [https://tonytomk.github.io/react-venn-example/](https://tonytomk.github.io/react-venn-example/)
- **Source Repository**: [github.com/tonytomk/react-venn](https://github.com/tonytomk/react-venn)

## Features

- **2-Set to 5-Set Support**: Seamlessly render Venn diagrams for up to five sets.
- **Interactive**: Hover and click interactions out of the box with built-in tooltips.
- **Customizable**: Beautiful built-in themes, per-region color overrides, spacing, and styling options.
- **Animated**: Smooth animations when data or layout changes.
- **TypeScript**: Written in TypeScript with full type definitions.

## Installation

```bash
npm install react-venn
# or
yarn add react-venn
# or
pnpm add react-venn
```

## Usage

You must import the CSS file for the component to style correctly.

```tsx
import { useState } from 'react';
import { VennDiagram } from 'react-venn';
import 'react-venn/style.css';

export default function App() {
  const data = [
    { name: 'React', sets: ['A'], value: 12 },
    { name: 'TypeScript', sets: ['B'], value: 15 },
    { name: 'React & TypeScript', sets: ['A', 'B'], value: 4 },
  ];

  return (
    <VennDiagram
      setsCount={2}
      data={data}
      theme="classic"
      width={400}
      height={400}
      showLabels={true}
      showValues={true}
      showTooltip={true}
    />
  );
}
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `setsCount` | `2 \| 3 \| 4 \| 5` | `2` | Number of sets in the diagram. |
| `data` | `VennDataItem[]` | `[]` | Array of data items. A `VennDataItem` expects `name`, `sets` (array of strings like `['A']` or `['A', 'B']`), and `value`. |
| `theme` | `ThemePresetName` | `'classic'` | The color theme (`classic`, `pastel`, `dark`, `sunset`, `emerald`). |
| `colors` | `VennColors` | `undefined` | Optional per-region color overrides. |
| `width` | `number \| string` | `400` | Width of the SVG canvas. |
| `height` | `number \| string` | `400` | Height of the SVG canvas. |
| `spacing` | `number` | `0.5` | The overlap spacing. |
| `radius` | `number` | auto | Circle radius for 2-set and 3-set diagrams. |
| `fillOpacity` | `number` | `0.65` | Opacity of the fill colors. |
| `hoverOpacity` | `number` | `0.85` | Opacity of the hovered region. |
| `strokeWidth` | `number` | `2` | Width of the region borders. |
| `strokeColor` | `string` | `undefined` | Overrides the theme's border color. |
| `hoverStrokeColor` | `string` | `undefined` | Overrides the theme's hovered-border color. |
| `showLabels` | `boolean` | `true` | Shows region labels. |
| `showValues` | `boolean` | `true` | Shows region values. |
| `showTooltip` | `boolean` | `true` | Shows the hover tooltip. |
| `animated` | `boolean` | `true` | Enables smooth transitions. |
| `animationDuration` | `number` | `200` | Transition duration in milliseconds. |
| `fontSize` | `number` | `13` | Base SVG text size in pixels. |
| `valueFormat` | `(value, regionId) => string` | `undefined` | Formats displayed values and tooltip values. |
| `renderLabel` | `(region) => ReactNode` | `undefined` | Replaces a region's built-in label/value content. |
| `renderTooltip` | `(region) => ReactNode` | `undefined` | Replaces the default hover tooltip. |
| `labelStyle` | `CSSProperties` | `undefined` | Extra styles for label text. |
| `valueStyle` | `CSSProperties` | `undefined` | Extra styles for value text. |
| `onRegionClick` | `(region: VennRegionInfo) => void` | `undefined` | Callback when a region is clicked. |
| `onRegionHover` | `(region: VennRegionInfo \| null) => void` | `undefined` | Callback when a region is hovered. |
| `className` | `string` | `''` | Extra class name for the wrapper. |
| `style` | `CSSProperties` | `undefined` | Inline styles for the wrapper. |

For a five-set diagram, use `setsCount={5}` and identify every region with
letters from `A` through `E` in its `sets` array. For example,
`{ sets: ['A', 'C', 'E'], name: 'A, C & E', value: 4 }` renders the `ACE`
intersection.

For three-set diagrams, provide the A/C overlap as `sets: ['A', 'C']`; it is
rendered as the `CA` region alongside `AB`, `BC`, and `ABC`.

Customize one or more set colours, or a specific intersection, with `colors`:

```tsx
<VennDiagram
  setsCount={5}
  data={data}
  colors={{ A: '#22c55e', C: '#f43f5e', ACE: '#7c3aed' }}
/>
```

## License

MIT © Tony Tom K
