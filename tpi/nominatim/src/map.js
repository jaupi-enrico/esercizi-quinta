import 'leaflet/dist/leaflet.css';
import { Map as LeafletMap, TileLayer, Marker, Icon, LayerGroup, latLngBounds } from 'leaflet';
import iconUrl from 'leaflet/dist/images/marker-icon.png';
import iconRetinaUrl from 'leaflet/dist/images/marker-icon-2x.png';
import shadowUrl from 'leaflet/dist/images/marker-shadow.png';

// Con Vite le icone di default di Leaflet vanno impostate a mano
delete Icon.Default.prototype._getIconUrl;
Icon.Default.mergeOptions({ iconUrl, iconRetinaUrl, shadowUrl });

const map = new LeafletMap('map').setView([41.9, 12.5], 5);

new TileLayer(import.meta.env.VITE_TILE_URL, {
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
}).addTo(map);

const markerLayer = new LayerGroup().addTo(map);

// Aggiunge un marker e lo restituisce
export function aggiungiMarker(lat, lon, testo) {
  return new Marker([lat, lon])
    .bindPopup(testo)
    .addTo(markerLayer);
}

export function pulisciMarker() {
  markerLayer.clearLayers();
}

export function centra(lat, lon, zoom = 16) {
  map.setView([lat, lon], zoom);
}

export function adattaVista(punti) {
  if (punti.length) map.fitBounds(latLngBounds(punti), { padding: [30, 30], maxZoom: 16 });
}
