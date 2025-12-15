function tomarDatos(){
    return new Promise ((resuelta) => {
        setTimeout(() => {
            console.log("Datos tomados");
            resuelta();
        }, 1000);
    });
}

function procesarDatos(datos){
    return new Promise ((resuelta) => {
        setTimeout(() => {
            console.log("Datos procesados");
            resuelta(datos);
        }, 1000);
    });
}

function mostrarResultado(resultado){
    return new Promise ((resuelta) => {
    setTimeout (()=> {
        console.log("Resultado mostrado");
        resuelta(resultado);
    }, 1000);   
})};

tomarDatos()
.then(datos => procesarDatos(datos))
.then(resultado => mostrarResultado(resultado))
.then(() => {
    console.log("Proceso completado");
});





console.log("Iniciando proceso asincrónico...");

