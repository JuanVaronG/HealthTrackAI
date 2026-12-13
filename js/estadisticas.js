// HealthTrack AI
// Estadísticas basadas en registros locales

document.addEventListener("DOMContentLoaded", function () {

    // Recuperar registros JSON de forma segura
    function obtenerRegistro(clave) {

        try {
            const guardado = localStorage.getItem(clave);

            return guardado ? JSON.parse(guardado) : null;

        } catch (error) {
            console.error("Error al leer " + clave, error);
            return null;
        }
    }

    // Limitar porcentajes entre 0 y 100
    function porcentaje(valor, referencia) {

        const numero = Number(valor);

        if (!Number.isFinite(numero) || numero < 0) {
            return 0;
        }

        return Math.min(
            100,
            Math.max(0, (numero / referencia) * 100)
        );
    }

    // Actualizar ancho de una barra
    function actualizarBarra(id, valor) {

        const barra = document.getElementById(id);

        if (barra) {
            barra.style.width = valor + "%";
        }
    }

    // HIDRATACIÓN
    let vasos = 0;

    try {
        const valorGuardado = localStorage.getItem("vasosConsumidos");
        const numero = Number(valorGuardado);

        if (valorGuardado !== null && Number.isFinite(numero)) {
            vasos = Math.min(8, Math.max(0, Math.trunc(numero)));
        }
    } catch (error) {
        console.error("Error al leer hidratación:", error);
    }

    const porcentajeAgua = porcentaje(vasos, 8);

    document.getElementById("stat-water-text").textContent =
        vasos + " de 8 vasos registrados (" +
        porcentajeAgua.toFixed(0) + "%).";

    actualizarBarra("stat-water-bar", porcentajeAgua);

    document.getElementById("water-progress")
        .setAttribute("aria-valuenow", porcentajeAgua.toFixed(0));


    // SUEÑO
    const sueno = obtenerRegistro("registroSueno");

    if (sueno && Number.isFinite(Number(sueno.horas))) {

        const horas = Number(sueno.horas);

        document.getElementById("stat-sleep-text").textContent =
            horas + " horas registradas. Calidad: " +
            (sueno.calidad || "No indicada") + ".";

        actualizarBarra(
            "stat-sleep-bar",
            porcentaje(horas, 8)
        );

    } else {

        document.getElementById("stat-sleep-text").textContent =
            "Todavía no hay un registro de sueño.";

        actualizarBarra("stat-sleep-bar", 0);
    }


    // EJERCICIO
    const ejercicio = obtenerRegistro("registroEjercicio");

    if (
        ejercicio &&
        Number.isFinite(Number(ejercicio.duracion))
    ) {

        const minutos = Number(ejercicio.duracion);
        const kcal = Number(ejercicio.calorias);

        document.getElementById("stat-exercise-text").textContent =
            (ejercicio.tipo || "Actividad") + ": " +
            minutos + " minutos. " +
            (Number.isFinite(kcal) ? kcal : 0) +
            " kcal estimadas.";

        actualizarBarra(
            "stat-exercise-bar",
            porcentaje(minutos, 60)
        );

    } else {

        document.getElementById("stat-exercise-text").textContent =
            "Todavía no hay un registro de ejercicio.";

        actualizarBarra("stat-exercise-bar", 0);
    }


    // ALIMENTACIÓN
    const alimentacion = obtenerRegistro("registroAlimentacion");

    if (
        alimentacion &&
        Number.isFinite(Number(alimentacion.calorias))
    ) {

        document.getElementById("stat-food-text").textContent =
            "Último registro: " +
            Number(alimentacion.calorias) +
            " kcal estimadas.";

        const comidas = [
            alimentacion.desayuno,
            alimentacion.almuerzo,
            alimentacion.cena
        ].filter(Boolean);

        document.getElementById("stat-food-detail").textContent =
            comidas.length > 0
                ? "Comidas registradas: " + comidas.join(" | ")
                : "No hay detalles de comidas disponibles.";

    } else {

        document.getElementById("stat-food-text").textContent =
            "Todavía no hay un registro de alimentación.";

        document.getElementById("stat-food-detail").textContent =
            "Registra tus comidas desde el módulo Alimentación.";
    }

});