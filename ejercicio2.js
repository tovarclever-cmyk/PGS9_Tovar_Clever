function dividir(a, b) {
    try {
        if (b === 0) {
            throw new Error("No se puede dividir por cero");
        }
        let resultado = a / b;
        console.log("Resultado de la división:", resultado);
    } catch (error) {
        console.log("Error en la operación dividir: " + error.message);
    }
}

dividir(10, 0);
dividir(10, 2);