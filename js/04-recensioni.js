// Traccia 04 · Le recensioni migliori
// La consegna è nel README, alla voce "04 · Le recensioni migliori".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const stelleRecensioni = [5, 3, 4, 5, 2, 5, 1, 4];

/*
  QUALE METODO? (una risposta per ogni domanda della traccia)
  Voglio: un nuovo array RecensioniAlmenoQuattro e lo stampo
  Metodo: utilizzo il filter
  Restituisce: numero

  STEPS
  1 -
  2 -
  3 -
*/

// # Il tuo codice
const RecensioniAlmenoQuattro = stelleRecensioni.filter((recensione) => recensione >= 4);
const RecensioniPiùQuattro = stelleRecensioni.filter((recensione) => recensione > 4);
const RecensioniPiùCinque = stelleRecensioni.filter((recensione) => recensione > 5);
// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

console.log(RecensioniAlmenoQuattro);
console.log(`Recensioni da 4 stelle in su: ${RecensioniAlmenoQuattro.length}`);
console.log(RecensioniPiùQuattro)
console.log(`Recensioni da 4 stelle in su: ${RecensioniPiùQuattro.length}`);
console.log(RecensioniPiùCinque);
