import { describe, expect, it } from 'vitest';
import { dijkstra } from '../src/core/dijkstra';
import { createGraph } from '../src/core/graph';
import { getGreedyRoute } from '../src/core/greedy';
import { getLegDistances } from '../src/core/routeSummary';
import { breadthFirstSearch, depthFirstSearch } from '../src/core/traversal';

describe('routing helpers', () => {
  it('finds the least-cost graph path and returns null for disconnected nodes', () => {
    const graph = createGraph(['A', 'B', 'C', 'D'], [
      { from: 'A', to: 'B', weight: 5 },
      { from: 'A', to: 'C', weight: 1 },
      { from: 'C', to: 'B', weight: 1 },
    ]);

    expect(dijkstra(graph, 'A', 'B')).toEqual({ path: ['A', 'C', 'B'], distance: 2 });
    expect(dijkstra(graph, 'A', 'D')).toBeNull();
  });

  it('rejects invalid graph edges', () => {
    expect(() => createGraph(['A'], [{ from: 'A', to: 'missing', weight: 1 }])).toThrow();
    expect(() => createGraph(['A', 'B'], [{ from: 'A', to: 'B', weight: -1 }])).toThrow();
  });

  it('keeps the start point and visits every destination once in greedy ordering', () => {
    const start = { lat: 0, lng: 0 };
    const destinations = [
      { lat: 0, lng: 2 },
      { lat: 0, lng: 1 },
      { lat: 2, lng: 0 },
    ];

    expect(getGreedyRoute(start, destinations)).toEqual([start, destinations[1], destinations[0], destinations[2]]);
    expect(destinations).toHaveLength(3);
  });

  it('returns each road leg distance without relying on a nonexistent route.legs property', () => {
    const instructions = [
      { distance: 120, time: 10, type: 'Head' },
      { distance: 80, time: 5, type: 'WaypointReached' },
      { distance: 200, time: 20, type: 'TurnLeft' },
      { distance: 100, time: 8, type: 'DestinationReached' },
    ];

    expect(getLegDistances(instructions, 3)).toEqual([200, 300]);
    expect(getLegDistances(instructions, 4)).toEqual([]);
  });

  it('traverses the reachable graph with breadth-first and depth-first search', () => {
    const graph = createGraph(['A', 'B', 'C', 'D'], [
      { from: 'A', to: 'B', weight: 1 },
      { from: 'A', to: 'C', weight: 1 },
      { from: 'C', to: 'D', weight: 1 },
    ]);

    expect(breadthFirstSearch(graph, 'A')).toEqual(['A', 'B', 'C', 'D']);
    expect(depthFirstSearch(graph, 'A')).toEqual(['A', 'B', 'C', 'D']);
  });
});