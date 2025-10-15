// Scrivi una funzione creaTimer che accetta un tempo (in ms) e restituisce una nuova funzione che avvia un setTimeout per stampare "Tempo scaduto!".


function creaTimer (ms) {
    // la funzione creaTimer fa partire un setTimeout del tempo indicato quando invocata la funzione iù avanti (ms)
        setTimeout (() => {
            console.log("tempo scaduto");  
        }, ms)
    }

// invoco la funzione passandole i millisecondi desiderati 
 creaTimer(5000)

