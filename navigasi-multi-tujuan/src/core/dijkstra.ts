import type { WeightedGraph } from './types';

export interface ShortestPath {
  path: string[];
  distance: number;
}

export function dijkstra(graph: WeightedGraph, start: string, destination: string): ShortestPath | null {
  if (!graph.has(start) || !graph.has(destination)) {
    throw new Error('Titik awal dan tujuan harus ada di dalam graf.');
  }

  const distances = new Map<string, number>();
  const previous = new Map<string, string>();
  const unvisited = new Set(graph.keys());
  for (const node of unvisited) distances.set(node, Infinity);
  distances.set(start, 0);

  while (unvisited.size > 0) {
    let current: string | undefined;
    let shortestDistance = Infinity;
    for (const node of unvisited) {
      const distance = distances.get(node)!;
      if (distance < shortestDistance) {
        current = node;
        shortestDistance = distance;
      }
    }

    if (current === undefined) break;
    if (current === destination) {
      const path = [destination];
      while (path[0] !== start) {
        const predecessor = previous.get(path[0]);
        if (predecessor === undefined) return null;
        path.unshift(predecessor);
      }
      return { path, distance: shortestDistance };
    }

    unvisited.delete(current);
    for (const [neighbor, weight] of graph.get(current)!) {
      if (!unvisited.has(neighbor)) continue;
      const candidate = shortestDistance + weight;
      if (candidate < distances.get(neighbor)!) {
        distances.set(neighbor, candidate);
        previous.set(neighbor, current);
      }
    }
  }

  return null;
}