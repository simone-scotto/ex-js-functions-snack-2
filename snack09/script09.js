function sequenzaOperazioni (operazioni, tempoIntervallo) {
    operazioni.forEach ((operazione, index) => {
        setTimeout(() => {
            operazione()
            // qui moltiplico l intervallo per l index di ogni elemento in modo da avere un ritardo progressivo all aumentare dell index
        }, tempoIntervallo * index)
    })
} 

sequenzaOperazioni([
    () => console.log("operazione1"),
    () => console.log("operazione2"),
    () => console.log("operazione3")
], 3000)