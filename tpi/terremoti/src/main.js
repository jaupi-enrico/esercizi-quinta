import './style.css'
import 'leaflet/dist/leaflet.css';
import {Map as LeafletMap, TileLayer, CircleMarker, LayerGroup} from 'leaflet';

const datasetUrl = import.meta.env.VITE_DATASET_URL;

async function getDati(url) {
  try {
    const response = await fetch(url)
    if(!response.ok) {
      throw new Error(`Errore HTTP: ${response.status}`)
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`Errore nei dati: ${error.message}`)
    return [];
  }
}

function getTerremoti(dati) {
  const terremoti = (dati.features ?? []).map((terremoto) => {
    return {
      magnitudo: terremoto.properties.mag,
      luogo: terremoto.properties.place,
      dataOra: new Date(terremoto.properties.time).toLocaleString("it-IT"),
      lat: terremoto.geometry.coordinates[1],
      lon: terremoto.geometry.coordinates[0],
    };
  })
  return terremoti;
}

const dati = await getDati(datasetUrl);
console.log(dati);

const terremoti = getTerremoti(dati);
console.log(terremoti);

const terremotiForti = terremoti.filter((terremoto) => {
  return terremoto.magnitudo > 4.5;
})

console.log(terremotiForti);

const mediaMagnitudo = terremoti.length ? terremoti.reduce((acc, terremoto) => acc + terremoto.magnitudo, 0) / terremoti.length : 0;
console.log(mediaMagnitudo);

const map = new LeafletMap('map').setView([25, 10], 2);

new TileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

const markerLayer = new LayerGroup().addTo(map);
const lista = document.getElementById('lista-terremoti');

function mostra(elenco) {
  markerLayer.clearLayers();
  lista.innerHTML = '';

  elenco.forEach((t) => {
    const marker = new CircleMarker([t.lat, t.lon], {
      radius: 6, color: 'red', fillColor: 'red', fillOpacity: 1, weight: 1,
    })
      .bindPopup(`<b>M ${t.magnitudo}</b><br>${t.luogo}<br>${t.dataOra}`)
      .addTo(markerLayer);

    const li = document.createElement('li');
    const mag = document.createElement('strong');
    mag.textContent = `M ${t.magnitudo}`;
    const luogo = document.createElement('span');
    luogo.textContent = t.luogo;
    const data = document.createElement('small');
    data.textContent = t.dataOra;
    const coord = document.createElement('small');
    coord.textContent = t.lat + ", " + t.lon;
    li.append(mag, luogo, data, coord);
    li.addEventListener('click', () => {
      map.setView([t.lat, t.lon], 6);
      marker.openPopup();
    });
    lista.append(li);
  });
}

document.getElementById('form-ricerca').addEventListener('submit', (e) => {
  e.preventDefault();
  const q = document.getElementById('barra-ricerca').value.trim().toLowerCase();
  mostra(terremoti.filter((t) => (t.luogo ?? '').toLowerCase().includes(q)));
});

mostra(terremoti);
