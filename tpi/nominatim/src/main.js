import './style.css';
import { search } from './api.js';
import { aggiungiMarker, pulisciMarker, centra, adattaVista } from './map.js';

const lista = document.getElementById('lista-luoghi');
const conteggio = document.getElementById('conteggio');

function mostra(luoghi) {
  pulisciMarker();
  lista.innerHTML = '';
  conteggio.textContent = luoghi.length ? `${luoghi.length} risultati` : 'Nessun risultato';

  luoghi.forEach((p) => {
    const lat = +p.lat;
    const lon = +p.lon;
    const marker = aggiungiMarker(lat, lon, p.display_name);

    const li = document.createElement('li');
    const nome = document.createElement('strong');
    nome.textContent = p.name || p.display_name.split(',')[0];
    const indirizzo = document.createElement('span');
    indirizzo.textContent = p.display_name;
    const coord = document.createElement('small');
    coord.textContent = `${lat}, ${lon}`;
    li.append(nome, indirizzo, coord);
    li.addEventListener('click', () => {
      centra(lat, lon);
      marker.openPopup();
    });
    lista.append(li);
  });

  adattaVista(luoghi.map((p) => [+p.lat, +p.lon]));
}

document.getElementById('form-ricerca').addEventListener('submit', async (e) => {
  e.preventDefault();
  const q = document.getElementById('barra-ricerca').value.trim();
  conteggio.textContent = 'Ricerca in corso...';
  try {
    mostra(await search(q));
  } catch (err) {
    conteggio.textContent = `Errore: ${err.message}`;
  }
});
