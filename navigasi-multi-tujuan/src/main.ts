import L from 'leaflet';
import { createRoadRoute } from './core/router';
import { getGreedyRoute } from './core/greedy';
import type { Coordinate, RouteMethod } from './core/types';
import { addPointMarker, createMapView, drawPointConnections, setPointMarkerAsStart } from './components/MapView';
import type { MapPoint } from './components/MapView';
import { renderAppShell, renderRouteResult, showMessage } from './components/ControlPanel';
import './style.css';

const app = document.getElementById('app');
if (!app) throw new Error('Elemen aplikasi #app tidak ditemukan.');
app.innerHTML = renderAppShell();

const map = createMapView('map');

let points: MapPoint[] = [];
let routingControl: L.Routing.Control | null = null;
let graphLines: L.Polyline[] = [];
let isGraphVisible = false;
let routeRequestId = 0;

map.on('click', (e: L.LeafletMouseEvent) => {
  clearCurrentRoute();
  const isStart = points.length === 0;
  const point: Coordinate = { lat: e.latlng.lat, lng: e.latlng.lng };
  points.push({ ...point, marker: addPointMarker(map, point, isStart) });
  showMessage(getOutput(), 'Titik ditambahkan. Pilih metode untuk menampilkan rute.', 'empty-state');
  if (isGraphVisible) drawGraphLines();
});

// --- 3. FUNGSI GAMBAR GRAF ---
function drawGraphLines() {
  graphLines.forEach(line => map.removeLayer(line));
  graphLines = drawPointConnections(map, points);
}

function getOutput(): HTMLElement {
  const output = document.getElementById('output');
  if (!output) throw new Error('Elemen hasil rute #output tidak ditemukan.');
  return output;
}

function clearCurrentRoute(): void {
  routeRequestId++;
  if (!routingControl) return;
  map.removeControl(routingControl);
  routingControl = null;
}

// --- 4. LOGIKA TOMBOL ---
const btnToggleGraph = document.getElementById('btn-toggle-graph')!;
L.DomEvent.disableClickPropagation(btnToggleGraph);

btnToggleGraph.addEventListener('click', (e) => {
  isGraphVisible = !isGraphVisible;
  const btn = e.currentTarget as HTMLButtonElement;
  
  if (isGraphVisible) {
    drawGraphLines();
    btn.innerHTML = '👁️ Sembunyikan Jaringan Graf';
    btn.classList.add('active');
  } else {
    graphLines.forEach(line => map.removeLayer(line));
    btn.innerHTML = '👁️ Tampilkan Jaringan Graf';
    btn.classList.remove('active');
  }
});

document.getElementById('btn-undo')?.addEventListener('click', () => {
  if (points.length === 0) return;
  clearCurrentRoute();
  const lastPoint = points.pop();
  if (lastPoint) map.removeLayer(lastPoint.marker);
  if (points.length > 0) setPointMarkerAsStart(points[0].marker);
  showMessage(getOutput(), points.length > 0 ? 'Titik terakhir dihapus.' : 'Belum ada rute yang dipilih.', 'empty-state');
  if (isGraphVisible) drawGraphLines();
});

document.getElementById('btn-reset')?.addEventListener('click', () => {
  clearCurrentRoute();
  points.forEach(p => map.removeLayer(p.marker));
  points = [];
  graphLines.forEach(line => map.removeLayer(line));
  graphLines = [];
  showMessage(getOutput(), 'Belum ada rute yang dipilih.', 'empty-state');
});

document.getElementById('btn-order')?.addEventListener('click', () => runRoute('order'));
document.getElementById('btn-greedy')?.addEventListener('click', () => runRoute('greedy'));

function runRoute(method: RouteMethod): void {
  if (points.length < 2) {
    showMessage(getOutput(), 'Pilih minimal satu titik awal dan satu tujuan di peta.', 'error-state');
    return;
  }

  clearCurrentRoute();
  const requestId = routeRequestId;
  const selectedPoints = points.map(({ lat, lng }) => ({ lat, lng }));
  const orderedPoints = method === 'greedy'
    ? getGreedyRoute(selectedPoints[0], selectedPoints.slice(1))
    : selectedPoints;
  const output = getOutput();
  showMessage(output, 'Menghitung rute jalan...', 'loading');

  routingControl = createRoadRoute(
    map,
    orderedPoints,
    (summary) => {
      if (requestId !== routeRequestId) return;
      renderRouteResult(output, orderedPoints, method, summary);
    },
    (message) => {
      if (requestId !== routeRequestId) return;
      showMessage(output, message, 'error-state');
    },
  );
}