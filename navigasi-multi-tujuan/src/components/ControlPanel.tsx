import type { Coordinate, RouteMethod, RouteLegSummary } from '../core/types';

export function renderAppShell(): string {
  return `
    <div class="app-container">
      <div class="sidebar">
        <div class="header">
          <h2>Navigasi Multi Tujuan</h2>
          <p class="subtitle">Pilih 1 titik awal dan beberapa titik tujuan di peta.</p>
        </div>
        <div class="action-buttons">
          <button id="btn-undo" class="btn btn-outline" style="border-color: #fca5a5; color: #ef4444;">
            <i class="icon">↶</i> Undo (Hapus Titik Terakhir)
          </button>
          <button id="btn-reset" class="btn btn-outline">
            <i class="icon">↺</i> Ulangi Pilih Titik
          </button>
          <div class="route-buttons">
            <button id="btn-order" class="btn btn-primary">
              <i class="icon">⇉</i> Sesuai Urutan
            </button>
            <button id="btn-greedy" class="btn btn-warning">
              <i class="icon">⚡</i> Otomatis (Greedy)
            </button>
          </div>
        </div>
        <div class="result-section">
          <h3 class="section-title">Detail Perjalanan</h3>
          <div id="output" class="output-card">
            <p class="empty-state">Belum ada rute yang dipilih.</p>
          </div>
        </div>
      </div>
      <div id="map" class="map-container">
        <div class="map-overlay-controls">
          <button id="btn-toggle-graph" class="btn-map-control">
            👁️ Tampilkan Jaringan Graf
          </button>
        </div>
      </div>
    </div>
  `;
}

export function showMessage(output: HTMLElement, message: string, className: string): void {
  const paragraph = document.createElement('p');
  paragraph.className = className;
  paragraph.textContent = message;
  output.replaceChildren(paragraph);
}

export function renderRouteResult(
  output: HTMLElement,
  points: Coordinate[],
  method: RouteMethod,
  summary: { totalDistance: number; legDistances: RouteLegSummary[] },
): void {
  const routeName = method === 'greedy' ? 'Greedy' : 'Sesuai urutan';
  const routeItems = points.map((point, index) => {
    const isStart = index === 0;
    return `
      <div class="route-item">
        <div class="dot ${isStart ? 'start' : 'dest'}"></div>
        <div class="route-info">
          <span class="route-name">${isStart ? 'Titik Awal' : `Tujuan ${index}`}</span>
          ${isStart ? '' : `<span class="route-coord">${point.lat.toFixed(4)}, ${point.lng.toFixed(4)}</span>`}
        </div>
      </div>
    `;
  }).join('');

  const legItems = summary.legDistances.length === points.length - 1
    ? summary.legDistances.map((leg, index) => `
        <div class="leg-item">
          <span>Ruas ${index + 1}</span>
          <span class="leg-dist">${(leg.distance / 1000).toFixed(2)} km</span>
        </div>
      `).join('')
    : '<p class="route-coord">Rincian jarak per ruas tidak tersedia.</p>';

  output.innerHTML = `
    <div class="result-summary">
      <div class="total-distance">
        <span class="label">Total Jarak (${routeName})</span>
        <span class="value">${(summary.totalDistance / 1000).toFixed(2)} <small>km</small></span>
      </div>
    </div>
    <div class="route-list">
      <h4 class="list-title">Urutan Kunjungan:</h4>
      ${routeItems}
    </div>
    <div class="leg-list">
      <h4 class="list-title">Rincian Ruas Jalan:</h4>
      ${legItems}
    </div>
  `;
}