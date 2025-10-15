
function eseguiEferma (messaggio, tempoAvvio, tempoFine) {
    setTimeout (() => {
        console.log("avvio");
        const intervallo = setInterval (() => {
        console.log(messaggio);
        
    }, 1000)
    setTimeout  (() => {
        clearInterval(intervallo)
        console.log("fine");
        
    }, tempoFine)
    
        
    }, tempoAvvio)
    
}

eseguiEferma("ciao", 3000, 10000)