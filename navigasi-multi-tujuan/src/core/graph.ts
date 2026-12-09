import type { GraphEdge, WeightedGraph } from './types';

export function createGraph(nodeIds: string[], edges: GraphEdge[], directed = false): WeightedGraph {
  const graph: WeightedGraph = new Map(nodeIds.map((id) => [id, new Map()]));

  for (const { from, to, weight } of edges) {
    if (!graph.has(from) || !graph.has(to)) {
      throw new Error(`Graf memiliki simpul yang tidak terdaftar: ${from} -> ${to}`);
    }
    if (!Number.isFinite(weight) || weight < 0) {
      throw new Error(`Bobot sisi harus berupa angka non-negatif: ${from} -> ${to}`);
    }
    graph.get(from)!.set(to, weight);
    if (!directed) graph.get(to)!.set(from, weight);
  }

  return graph;
}