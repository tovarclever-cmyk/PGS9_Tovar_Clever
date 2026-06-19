try {
    let resultado = 10 / 0;
    console.log("Resultado:", resultado);
} catch (error) {
    console.log("Error encontrado: " + error.message);
}