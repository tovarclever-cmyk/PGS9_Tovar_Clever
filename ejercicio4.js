function dividir(a, b) {
    try {
        if (b === 0) {
            throw new Error("No se puede dividir por cero");
        }
        let resultado = a / b;
        console.log("Resultado:", resultado);
    } catch (error) {
        console.log("Error capturado: " + error.message);
    }
}

dividir(10, 0);
dividir(15, 3);