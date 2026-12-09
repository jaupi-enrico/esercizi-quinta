const attivita = [ 

  { id: 1, titolo: "Analizzare i requisiti", stato: "Da fare", priorita: "Alta", responsabile: "Marta", oreStimate: 2 }, 

  { id: 2, titolo: "Disegnare l'interfaccia", stato: "In corso", priorita: "Media", responsabile: "Luca", oreStimate: 3 }, 

  { id: 3, titolo: "Creare il form", stato: "Da fare", priorita: "Alta", responsabile: "Sara", oreStimate: 4 }, 

  { id: 4, titolo: "Testare il salvataggio", stato: "Completato", priorita: "Media", responsabile: "Amir", oreStimate: 2 }, 

  { id: 5, titolo: "Scrivere il README", stato: "Da fare", priorita: "Bassa", responsabile: "Luca", oreStimate: 1 }, 

  { id: 6, titolo: "Correggere gli errori", stato: "In corso", priorita: "Alta", responsabile: "Marta", oreStimate: 3 } 

]; 

console.table(attivita);

const in_corso = attivita.filter((attivita) => {
    return attivita.stato === "In corso";
})

console.log(in_corso);

const responsabili = attivita.map((attivita) => {
    return `${attivita.titolo} - Responsabile : ${attivita.responsabile}`
})

console.log(responsabili);

const priorita = attivita.find((attivita) => {
    return attivita.priorita === "Alta" && attivita.stato === "Da fare";
})

console.log(priorita);

const oreRimanenti = attivita
    .filter((attivita) => attivita.stato !== "Completato")
    .reduce((totale, attivita) => totale + attivita.oreStimate, 0);

console.log(oreRimanenti);

const attivitaAggiornate = attivita.map((attivita) => {
    if (attivita.id === 3) {
        return { ...attivita, stato: "In corso" };
    }
    return attivita;
})

console.log(attivitaAggiornate);

console.log(`
REPORT PROGETTO
----------------
Numero totale attività: ${attivita.length}
Attività in corso: ${in_corso.length}
Ore complessive ancora necessarie: ${oreRimanenti}
`);