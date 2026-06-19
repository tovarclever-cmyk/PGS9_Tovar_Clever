function dividir(a, b) {
    try {
        if (b === 0) {
            throw new Error("No se puede dividir por cero");
        }
        let resultado = a / b;
        console.log("Resultado de la división:", resultado);
        return resultado;
    } catch (error) {
        console.log("Error: " + error.message);
    } finally {
        console.log("Intento de división completado");
    }
}

// Pruebas
dividir(10, 2);   // Resultado: 5 → "Intento de división completado"
dividir(8, 0);    // Error → "Intento de división completado"