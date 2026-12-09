import L from 'leaflet';
import 'leaflet-routing-machine';
import type { Coordinate, RouteLegSummary } from './types';
import { getLegDistances, type RouteInstruction } from './routeSummary';

export interface RoadRouteSummary {
  totalDistance: number;
  legDistances: RouteLegSummary[];
}

interface DetailedRoute {
  summary?: L.Routing.IRouteSummary;
  instructions?: RouteInstruction[];
}

export function createRoadRoute(
  map: L.Map,
  waypoints: Coordinate[],
  onRoute: (summary: RoadRouteSummary) => void,
  onError: (message: string) => void,
): L.Routing.Control {
  const control = L.Routing.control({
    waypoints: waypoints.map(({ lat, lng }) => L.latLng(lat, lng)),
    plan: L.Routing.plan(
      waypoints.map(({ lat, lng }) => L.latLng(lat, lng)),
      { addWaypoints: false, createMarker: () => false },
    ),
    router: L.Routing.osrmv1({
      serviceUrl: 'https://router.project-osrm.org/route/v1',
      profile: 'driving',
      language: 'id',
      timeout: 30000,
    }),
    addWaypoints: false,
    routeWhileDragging: false,
    fitSelectedRoutes: true,
    show: false,
    lineOptions: {
      styles: [{ color: '#2563eb', weight: 6, opacity: 0.85 }],
      addWaypoints: false,
      extendToWaypoints: true,
      missingRouteTolerance: 0,
    },
  });

  control.on('routesfound', (event: L.Routing.RoutingResultEvent) => {
    const route = event.routes[0] as DetailedRoute | undefined;
    const totalDistance = route?.summary?.totalDistance;
    if (!route || typeof totalDistance !== 'number' || !Number.isFinite(totalDistance)) {
      onError('Layanan peta tidak mengembalikan rute yang valid. Silakan coba lagi.');
      return;
    }

    onRoute({
      totalDistance,
      legDistances: getLegDistances(route.instructions ?? [], waypoints.length).map((distance) => ({ distance })),
    });
  });

  control.on('routingerror', (event: L.Routing.RoutingErrorEvent) => {
    const detail = event.error?.message;
    onError(detail
      ? `Rute gagal dihitung: ${detail}`
      : 'Rute gagal dihitung. Periksa koneksi internet lalu coba lagi.');
  });

  return control.addTo(map);
}