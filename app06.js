const usuarios = () => {
    try {
        fetch('datos.json');
    }catch (error) {
        console.log(error.message);
    }
}

usuarios();