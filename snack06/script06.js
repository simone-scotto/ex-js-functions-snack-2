function creaContatoreAutomatico (ms) {

    let contatore = 0 

    const intervallo = setInterval(() => {
        contatore++
        console.log("contatore:", contatore);
        
    // interrompo il loop qualdo il contatore arriva a 20

    if (contatore >= 20) {
        clearInterval(intervallo)
        console.log("contatore interrotto");
        
    }

 }, ms)
}

creaContatoreAutomatico(1000)