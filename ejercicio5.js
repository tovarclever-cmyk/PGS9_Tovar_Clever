function procesarDato(dato) {
    try {
        if (!dato) {
            throw new Error("El dato no puede estar vacío");
        }
        console.log("Procesando dato:", dato);
    } catch (error) {
        console.log("Error en el proceso: " + error.message);
    } finally {
        console.log("Operación finalizada");
    }
}

procesarDato("Hola");
procesarDato(null);