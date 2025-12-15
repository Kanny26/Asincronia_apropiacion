function tomarDatos(){
    setTimeout(() => {
        console.log("Datos tomados");
    }, 1000);
}

function procesarDatos(datos, callback){
    setTimeout(() => {
        console.log("Datos procesados");
        callback(datos);
    }, 1000);
}

function mostrarResultado(resultado, callback){
    setTimeout (()=> {
        console.log("Resultado mostrado");
        callback(resultado);
    }, 1000);   
}

tomarDatos(datos => {
    procesarDatos(datos, resultado => {
        mostrarResultado(resultado, () => {
            console.log("Proceso completado");
        });
    });
});
console.log("Iniciando proceso asincrónico...");

