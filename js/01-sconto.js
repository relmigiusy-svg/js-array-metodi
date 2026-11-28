// Traccia 01 · Lo sconto del 20%
// La consegna è nel README, alla voce "01 · Lo sconto del 20%".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const prezziOriginali = [10, 25, 4.5, 80, 12];

/*
  QUALE METODO? (una risposta per ogni domanda della traccia)
  Voglio: ottenere un nuovo array con prezzi scontati con ogni prezzo scontato del 20%
  Metodo: utilizzo map
  Restituisce: un numero arrotondato dentro un nuovo array

  STEPS
  1 - Ho l'array già impostato, devo riscriverlo 
  2 - imposto prezziScontati trovandolo con .map
  3 - all'interno di map c'è una funzione con cui mi calcolo il prezzo scontato
  4- Stampo in console
*/

// # Il tuo codice

const prezziScontati = prezziOriginali.map((prezzo) => prezzo - ((prezzo / 100) * 20))

// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

console.log(prezziScontati);
console.log(prezziOriginali);