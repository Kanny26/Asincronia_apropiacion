function procesarPedido(Callbacks){
    console.log("Preparacion del pedido...");
    setTimeout(()=>{
        Callbacks("Pedido finalizado");
    }, 3000);
}

procesarPedido(mensaje => console.log(mensaje));

console.log("A la espera del pedido")