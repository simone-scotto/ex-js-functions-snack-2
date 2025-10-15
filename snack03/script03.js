//Definisci una funzione eseguiOperazione che accetta tre parametri: due numeri e una funzione operatore (callback). La funzione deve eseguire l'operazione fornita sui due numeri.


const eseguiOperazione = (a, b, operazioneCallback) => operazioneCallback (a, b);

const somma = (a, b) => a + b;

const moltiplicazione = (a, b) => a * b;

console.log(eseguiOperazione(6, 6, somma));

console.log(eseguiOperazione(5, 3, moltiplicazione));