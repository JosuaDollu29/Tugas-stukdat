import type { Coordinate } from './types';

export const haversineDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
  const earthRadiusKm = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) ** 2
    + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon / 2) ** 2;
  return earthRadiusKm * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};

export const getGreedyRoute = <T extends Coordinate>(start: T, destinations: T[]): T[] => {
  let current = start;
  let remaining = [...destinations];
  let route = [current];

  while (remaining.length > 0) {
    let closestIndex = 0;
    let minDistance = Infinity;

    remaining.forEach((dest, index) => {
      const dist = haversineDistance(current.lat, current.lng, dest.lat, dest.lng);
      if (dist < minDistance) {
        minDistance = dist;
        closestIndex = index;
      }
    });

    current = remaining[closestIndex];
    route.push(current);
    remaining.splice(closestIndex, 1);
  }
  return route;
};