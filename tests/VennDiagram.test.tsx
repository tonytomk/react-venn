import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { VennDiagram } from '../src/VennDiagram';
import { VennDataItem } from '../src/types';
import { get3SetVennPaths, parseVennDataItems } from '../src/utils';

describe('VennDiagram Component', () => {
  const data2Set: VennDataItem[] = [
    { name: 'React', sets: ['A'], value: 15 },
    { name: 'TypeScript', sets: ['B'], value: 20 },
    { name: 'React & TypeScript', sets: ['A', 'B'], value: 5 },
  ];

  const data3Set: VennDataItem[] = [
    { name: 'React', sets: ['A'], value: 10 },
    { name: 'TypeScript', sets: ['B'], value: 12 },
    { name: 'CSS', sets: ['C'], value: 15 },
    { name: 'React & TypeScript', sets: ['A', 'B'], value: 3 },
    { name: 'TypeScript & CSS', sets: ['B', 'C'], value: 4 },
    { name: 'CSS & React', sets: ['A', 'C'], value: 2 },
    { name: 'React & TypeScript & CSS', sets: ['A', 'B', 'C'], value: 1 },
  ];

  it('renders a 2-set Venn diagram with correct paths and text', () => {
    const { container } = render(
      <VennDiagram setsCount={2} data={data2Set} />
    );

    const paths = container.querySelectorAll('path.react-venn-region');
    expect(paths).toHaveLength(3);

    expect(screen.getByText('React')).toBeInTheDocument();
    expect(screen.getByText('TypeScript')).toBeInTheDocument();
    expect(screen.getByText('React & TypeScript')).toBeInTheDocument();

    expect(screen.getByText('15')).toBeInTheDocument();
    expect(screen.getByText('20')).toBeInTheDocument();
    expect(screen.getByText('5')).toBeInTheDocument();
  });

  it('renders a 3-set Venn diagram with correct paths and text', () => {
    const { container } = render(
      <VennDiagram setsCount={3} data={data3Set} />
    );

    const paths = container.querySelectorAll('path.react-venn-region');
    expect(paths).toHaveLength(7);

    expect(screen.getByText('React')).toBeInTheDocument();
    expect(screen.getByText('TypeScript')).toBeInTheDocument();
    expect(screen.getByText('CSS')).toBeInTheDocument();
    expect(screen.getByText('React & TypeScript')).toBeInTheDocument();
    expect(screen.getByText('React & TypeScript & CSS')).toBeInTheDocument();

    expect(screen.getByText('10')).toBeInTheDocument();
    expect(screen.getByText('12')).toBeInTheDocument();
    expect(screen.getByText('1')).toBeInTheDocument();
  });

  it('uses an amber center and centered positions for 3-set regions', () => {
    const { container } = render(<VennDiagram setsCount={3} data={data3Set} />);
    const paths = container.querySelectorAll('path.react-venn-region');
    expect(paths[6]).toHaveAttribute('fill', '#a16207');

    const regions = get3SetVennPaths(400, 400);
    const byId = Object.fromEntries(regions.map(region => [region.id, region]));
    expect(byId.A.labelPosition.y).toBeLessThan(byId.ABC.labelPosition.y);
    expect(byId.B.labelPosition.x).toBeLessThan(byId.ABC.labelPosition.x);
    expect(byId.C.labelPosition.x).toBeGreaterThan(byId.ABC.labelPosition.x);
    expect(byId.AB.labelPosition.y).toBeLessThan(byId.ABC.labelPosition.y);
    expect(byId.CA.labelPosition.x).toBeGreaterThan(byId.ABC.labelPosition.x);
    expect(byId.BC.labelPosition.y).toBeGreaterThan(byId.ABC.labelPosition.y);
  });

  it('maps A/C data to the 3-set CA region', () => {
    const { values } = parseVennDataItems(data3Set, 3);
    expect(values.CA).toBe(2);
  });

  it('triggers onRegionClick callback when clicking a region path', () => {
    const handleClick = vi.fn();
    const { container } = render(
      <VennDiagram setsCount={2} data={data2Set} onRegionClick={handleClick} />
    );

    const firstPath = container.querySelector('path');
    expect(firstPath).toBeInTheDocument();

    if (firstPath) {
      fireEvent.click(firstPath);
      expect(handleClick).toHaveBeenCalledTimes(1);
      expect(handleClick).toHaveBeenCalledWith(
        expect.objectContaining({
          id: 'A',
          label: 'React',
          value: 15,
          percentage: 37.5,
        })
      );
    }
  });

  it('shows tooltip on hover', async () => {
    const handleHover = vi.fn();
    const { container } = render(
      <VennDiagram setsCount={2} data={data2Set} onRegionHover={handleHover} />
    );

    const paths = container.querySelectorAll('path');
    const firstPath = paths[0];

    expect(screen.queryByText('Percentage:')).not.toBeInTheDocument();

    fireEvent.mouseEnter(firstPath);
    expect(handleHover).toHaveBeenCalledWith(
      expect.objectContaining({
        id: 'A',
        label: 'React',
        value: 15,
      })
    );

    expect(screen.getAllByText('React')).toHaveLength(2);
    expect(screen.getByText('37.5%')).toBeInTheDocument();

    fireEvent.mouseLeave(firstPath);
    expect(handleHover).toHaveBeenLastCalledWith(null);
    expect(screen.queryByText('37.5%')).not.toBeInTheDocument();
  });

  it('respects showLabels and showValues props', () => {
    render(
      <VennDiagram
        setsCount={2}
        data={data2Set}
        showLabels={false}
        showValues={false}
      />
    );

    expect(screen.queryByText('React')).not.toBeInTheDocument();
    expect(screen.queryByText('TypeScript')).not.toBeInTheDocument();
    expect(screen.queryByText('15')).not.toBeInTheDocument();
  });

  it('accepts five-set color overrides', () => {
    const data5Set: VennDataItem[] = [
      { name: 'A', sets: ['A'], value: 1 },
      { name: 'A & C', sets: ['A', 'C'], value: 2 },
    ];
    const { container } = render(
      <VennDiagram setsCount={5} data={data5Set} colors={{ A: '#123456', AC: '#abcdef' }} />
    );

    const paths = container.querySelectorAll('path.react-venn-region');
    expect(paths).toHaveLength(31);
    expect(paths[0]).toHaveAttribute('fill', '#123456');
    expect(paths[6]).toHaveAttribute('fill', '#abcdef');
  });
});
