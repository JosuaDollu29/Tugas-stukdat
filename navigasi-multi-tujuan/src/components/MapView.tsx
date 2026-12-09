import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet-routing-machine/dist/leaflet-routing-machine.css';
import type { Coordinate } from '../core/types';

export interface MapPoint extends Coordinate {
  marker: L.Marker;
}

const startIcon = L.divIcon({
  className: 'custom-marker-start',
  html: '<div class="marker-pin start"></div>',
  iconSize: [30, 42],
  iconAnchor: [15, 42],
});

const destinationIcon = L.divIcon({
  className: 'custom-marker-dest',
  html: '<div class="marker-pin dest"></div>',
  iconSize: [30, 42],
  iconAnchor: [15, 42],
});

export function createMapView(elementId: string): L.Map {
  const map = L.map(elementId).setView([-7.281, 112.795], 14);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors',
    maxZoom: 19,
  }).addTo(map);
  return map;
}

export function addPointMarker(map: L.Map, point: Coordinate, isStart: boolean): L.Marker {
  return L.marker([point.lat, point.lng], { icon: isStart ? startIcon : destinationIcon }).addTo(map);
}

export function setPointMarkerAsStart(marker: L.Marker): void {
  marker.setIcon(startIcon);
}

export function drawPointConnections(map: L.Map, points: MapPoint[]): L.Polyline[] {
  const lines: L.Polyline[] = [];
  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
      lines.push(L.polyline([
        [points[i].lat, points[i].lng],
        [points[j].lat, points[j].lng],
      ], {
        color: '#94a3b8',
        weight: 2,
        dashArray: '5, 10',
        opacity: 0.6,
      }).addTo(map));
    }
  }
  return lines;
}