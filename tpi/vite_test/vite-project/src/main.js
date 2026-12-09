const datesetURL = import.meta.env.VITE_DATASET_URL;
 
async function promiseFetch(url) {
  try {
    const response = await fetch(url);
 
    if (!response.ok) {
      throw new Error(`Errore HTTP: ${response.status}`);
    }
 
    const data = await response.json();
    return data;
 
  } catch (error) {
    console.error(`Errore: ${error.message}`);
    return [];
  }
}
 
const arrayData = await promiseFetch(datesetURL);
 
function calcolaTotale(dati) {
  const totale = dati.reduce(function(somma, item) {
    return somma + Number(item["Totale (Smc)"]);
  }, 0);
  return totale;
}
 
function rendertable(dati) {
  let row = "";
  for (let i = 0; i < dati.length; i++) {
    const item = dati[i];
 
    row += `<tr>
              <td>${item["Anno"]}</td>
              <td>${item["Data"]}</td>
              <td>${item["Giorno"]}</td>
              <td>${item["Totale (Smc)"]}</td>
            </tr>`;
  }
 
  const totaleGas = calcolaTotale(dati);
 
  document.getElementById("tabella").innerHTML = `
    <h3>Totale gas: ${totaleGas} Smc</h3>
    <table border="1">
      <thead>
        <tr>
          <th>Anno</th>
          <th>Data</th>
          <th>Giorno</th>
          <th>Totale (Smc)</th>
        </tr>
      </thead>
      <tbody>
        ${row}
      </tbody>
    </table>`;
}
 
function filtraAnni() {
  const anni = [];
  for (let i = 0; i < arrayData.length; i++) {
    const anno = arrayData[i]["Anno"];
    if (!anni.includes(anno)) {
      anni.push(anno);
    }
  }
 
  let opzioni = `<option value="tutti">Tutti</option>`;
  for (let i = 0; i < anni.length; i++) {
    opzioni += `<option value="${anni[i]}">${anni[i]}</option>`;
  }
 
  document.getElementById("app").innerHTML = `
    <label>Scegli anno: </label>
    <select id="select-anno">${opzioni}</select>
    <div id="tabella"></div>
  `;
 
  rendertable(arrayData);
 
  document.getElementById("select-anno").addEventListener("change", function(e) {
    const annoScelto = e.target.value;
 
    if (annoScelto === "tutti") {
      rendertable(arrayData);
    } else {
      const filtrati = arrayData.filter(function(item) {
        return String(item["Anno"]) == annoScelto;
      });
      rendertable(filtrati);
    }
  });
}
 
filtraAnni();
 