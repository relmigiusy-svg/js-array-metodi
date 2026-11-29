// Traccia 03 · Il primo esame non superato
// La consegna è nel README, alla voce "03 · Il primo esame non superato".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const votiEsami = [24, 28, 17, 30, 15];

/*
  QUALE METODO? (una risposta per ogni domanda della traccia)
  Voglio: trovare il primo voto sotto 18 e salvarlo in una nuova variabile primoEsameSuperato
  Metodo: found con if
  Restituisce: numero

  STEPS
  1 - Allora io ho un array di voti su questo array mi creo un altra costante
  2 - const PrimoEsameSuperato, utilizzo il found per cercazre uun voto minore di 18
  3 -
*/

// # Il tuo codice

const primoEsameNonSuperato = votiEsami.find((voto) => voto < 18);
// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

console.log(primoEsameNonSuperato);

// con il find non devo mettere if ma nella funzione metto il paramentro. 