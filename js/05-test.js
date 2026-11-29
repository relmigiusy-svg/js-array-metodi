// Traccia 05 · Tutti i test superati?
// La consegna è nel README, alla voce "05 · Tutti i test superati?".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const esitiTest = [true, true, false, true];

/*
  QUALE METODO? (una risposta per ogni domanda della traccia)
  Voglio:
  Metodo: some ed every
  Restituisce:

  STEPS
  1 -
  2 -
  3 -
*/

// # Il tuo codice

// dato che devo usare some o every mi devo ricordare che some risponde alladomanda "almeno uno supera
// la condizione?" mentre every "la superano tutti?"

const tuttiSuperati = esitiTest.every((esito) => esito)
const testFallito = esitiTest.some((esito) => esito === false);

// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

console.log(tuttiSuperati);
console.log(testFallito);

// si può stampare anche diretta<mente in console se non vogliamo la nuova costante