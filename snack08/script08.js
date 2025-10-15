function contoAllaRovesccia (n) {
    let contatore = n
    const intervallo = setInterval(() => {
        
        console.log(contatore);
        contatore--
        if ( contatore < 0) {
            clearInterval(intervallo)
            console.log("tempo scaduto");
            
        }
        

    }, 1000)
}

contoAllaRovesccia(5)