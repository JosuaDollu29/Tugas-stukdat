import type { WeightedGraph } from './types';

export function breadthFirstSearch(graph: WeightedGraph, start: string): string[] {
  if (!graph.has(start)) throw new Error(`Simpul tidak ditemukan: ${start}`);
  const visited = new Set([start]);
  const queue = [start];
  const order: string[] = [];

  while (queue.length > 0) {
    const current = queue.shift()!;
    order.push(current);
    for (const neighbor of graph.get(current)!.keys()) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);
      }
    }
  }
  return order;
}

export function depthFirstSearch(graph: WeightedGraph, start: string): string[] {
  if (!graph.has(start)) throw new Error(`Simpul tidak ditemukan: ${start}`);
  const visited = new Set<string>();
  const order: string[] = [];

  function visit(node: string): void {
    if (visited.has(node)) return;
    visited.add(node);
    order.push(node);
    for (const neighbor of graph.get(node)!.keys()) visit(neighbor);
  }

  visit(start);
  return order;
}