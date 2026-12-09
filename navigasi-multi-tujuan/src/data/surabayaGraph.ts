import { createGraph } from '../core/graph';
import type { GraphEdge } from '../core/types';

export const surabayaNodeIds = [
  'ITS',
  'Galaxy Mall',
  'Kampus C Unair',
  'Kenjeran',
  'Pakuwon City',
];

export const surabayaEdges: GraphEdge[] = [
  { from: 'ITS', to: 'Galaxy Mall', weight: 2.2 },
  { from: 'ITS', to: 'Kampus C Unair', weight: 3.1 },
  { from: 'Galaxy Mall', to: 'Kampus C Unair', weight: 2.7 },
  { from: 'Kampus C Unair', to: 'Kenjeran', weight: 4.5 },
  { from: 'ITS', to: 'Pakuwon City', weight: 3.8 },
  { from: 'Pakuwon City', to: 'Kenjeran', weight: 5.2 },
];

export const surabayaGraph = createGraph(surabayaNodeIds, surabayaEdges);