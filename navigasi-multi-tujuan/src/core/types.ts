export interface Coordinate {
  lat: number;
  lng: number;
}

export interface GraphEdge {
  from: string;
  to: string;
  weight: number;
}

export type WeightedGraph = Map<string, Map<string, number>>;

export type RouteMethod = 'order' | 'greedy';

export interface RouteLegSummary {
  distance: number;
}