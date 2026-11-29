// Traccia 06 · Sotto zero
// La consegna è nel README, alla voce "06 · Sotto zero".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const temperatureMedie = [3.5, 1.2, -0.8, 2.1, 4, -2.3, 0.5];

/*
  QUALE METODO? (una risposta per ogni domanda della traccia)
  Voglio: devo scoprire se c'è almeno un giorno sotto zero e poi contare anche quanti sono
  Metodo: some e filter
  Restituisce: booleano e poi un numero

  STEPS
  1 -
  2 -
  3 -
*/

// # Il tuo codice
const temperatureSottoZero = temperatureMedie.some((temperatura) => temperatura < 0);
const giorniSottoZero = temperatureMedie.filter((temperatura) => temperatura < 0)
// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

console.log(temperatureSottoZero);
console.log(giorniSottoZero.length)
