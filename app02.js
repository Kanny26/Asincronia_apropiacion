// Crea un ciclo muy grande (por ejemplo, uno que cuente hasta millones) y observa cómo afecta la
// ejecución del programa.

console.log("ciclo bloqueante");

for(let i = 0; i < 1e8; i++) {
    // ciclo bloqueante
    setTimeout(()=>{
        console.log("Operacion que tardo 2 segundo")
    }, 2000);
}

console.log("Fin");