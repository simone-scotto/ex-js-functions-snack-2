function stampaOgniSecondo (messaggio) {
    const intervallo = setInterval(()=> {
        console.log(messaggio);
        
    }, 1000)

    setTimeout(() => {
    clearInterval(intervallo)
    console.log("loop interrotto");
    
}, 5000)


}
stampaOgniSecondo("Ciao a tutti!") 

// versione in cui passo alla funzione anche ms cosi da poterla riutilizzare per intervalli diversi 

/* function stampaOgniSecondo (messaggio, ms) {
    const intervallo = setInterval(()=> {
        console.log(messaggio);
        
    }, 1000)

    setTimeout(() => {
    clearInterval(intervallo)
    console.log("loop interrotto");
    
}, ms)


}
stampaOgniSecondo("Ciao a tutti!", 5000)

 */