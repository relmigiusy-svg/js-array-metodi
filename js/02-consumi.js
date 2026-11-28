// Traccia 02 · I consumi di casa
// La consegna è nel README, alla voce "02 · I consumi di casa".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const consumiKwh = [8.2, 12.5, 15.1, 9.8, 22.4, 7.3, 18.9];
const sogliaAllarme = 15;

/*
  QUALE METODO? (una risposta per ogni domanda della traccia)
  Voglio: Stampare in console i consumu con il numero del giorno. Inoltre se il consumo supera sogliaAllarme, stampo con console.warn
  Metodo: forEach
  Restituisce:

  STEPS
  1 -
  2 -
  3 -
*/

// # Il tuo codice

consumiKwh.forEach((consumo, indice) => {
  if (consumo > sogliaAllarme) {
    console.warn(`Giorno ${indice + 1} : ${consumo}, Consumo alto!`)
  }
  else {
    console.log(`Giorno ${indice + 1}: ${consumo} Kwh`)
  }
});

/* con il foreach lavoro direttamente sulla costante che ho e all'interno della funzione
metto tutti gli if del caso e poi stampo */

// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

