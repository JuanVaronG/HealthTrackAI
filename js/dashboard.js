// ============================================
// HEALTHTRACK AI
// DASHBOARD CON DATOS REALES
// ============================================

document.addEventListener("DOMContentLoaded", function () {

    // Recuperar información JSON de localStorage
    function obtenerRegistro(clave) {

        try {
            const guardado = localStorage.getItem(clave);

            return guardado ? JSON.parse(guardado) : null;

        } catch (error) {
            console.error("Error al recuperar:", clave, error);
            return null;
        }
    }

    function actualizarTexto(id, texto) {

        const elemento = document.getElementById(id);

        if (elemento) {
            elemento.textContent = texto;
        }
    }

    function actualizarBarra(id, valor) {

        const elemento = document.getElementById(id);

        if (!elemento) {
            return;
        }

        const numero = Number(valor);

        const porcentaje = Number.isFinite(numero)
            ? Math.min(100, Math.max(0, numero))
            : 0;

        elemento.style.width = porcentaje + "%";
    }

    function calcularPorcentaje(valor, referencia) {

        const numero = Number(valor);

        if (!Number.isFinite(numero) || numero < 0) {
            return 0;
        }

        return Math.min(100, (numero / referencia) * 100);
    }

    // ========================================
    // SALUDO PERSONALIZADO
    // ========================================

    const perfil = obtenerRegistro("perfilHealthTrack");

    if (perfil && perfil.nombre) {

        const primerNombre = perfil.nombre.trim().split(/\s+/)[0];

        actualizarTexto(
            "dashboard-welcome",
            "Hola, " + primerNombre +
            ". Así van tus hábitos registrados."
        );
    }

    // ========================================
    // HIDRATACIÓN DEL DÍA ACTUAL
    // ========================================

    const hoy = new Date();

    const fechaActual = [
        hoy.getFullYear(),
        String(hoy.getMonth() + 1).padStart(2, "0"),
        String(hoy.getDate()).padStart(2, "0")
    ].join("-");

    const fechaHidratacion = localStorage.getItem(
        "fechaHidratacion"
    );

    const valorAgua = localStorage.getItem("vasosConsumidos");

    let vasos = 0;

    if (fechaHidratacion === fechaActual && valorAgua !== null) {

        const numero = Number(valorAgua);

        if (
            Number.isInteger(numero) &&
            numero >= 0 &&
            numero <= 8
        ) {
            vasos = numero;
        }
    }

    const porcentajeAgua = calcularPorcentaje(vasos, 8);

    actualizarTexto(
        "dashboard-water",
        vasos + "/8 vasos"
    );

    actualizarTexto(
        "dashboard-water-detail",
        porcentajeAgua.toFixed(0) + "% de la meta diaria"
    );

    actualizarTexto(
        "summary-water",
        vasos + " de 8 vasos"
    );

    actualizarBarra(
        "dashboard-water-progress",
        porcentajeAgua
    );

    actualizarBarra(
        "summary-water-bar",
        porcentajeAgua
    );

    if (vasos >= 8) {

        actualizarTexto(
            "recommendation-water-title",
            "Meta de hidratación completada"
        );

        actualizarTexto(
            "recommendation-water-text",
            "Registraste los 8 vasos de tu meta de hoy."
        );

    } else {

        actualizarTexto(
            "recommendation-water-title",
            "Continúa registrando tu hidratación"
        );

        actualizarTexto(
            "recommendation-water-text",
            "Te faltan " + (8 - vasos) +
            " vasos para completar tu meta diaria."
        );
    }

    // ========================================
    // SUEÑO
    // ========================================

    const sueno = obtenerRegistro("registroSueno");

    if (
        sueno &&
        sueno.horas !== null &&
        sueno.horas !== "" &&
        Number.isFinite(Number(sueno.horas))
    ) {

        const horas = Number(sueno.horas);

        const porcentajeSueno = calcularPorcentaje(horas, 8);

        actualizarTexto(
            "dashboard-sleep",
            horas + " h"
        );

        actualizarTexto(
            "dashboard-sleep-detail",
            "Calidad: " + (sueno.calidad || "No indicada")
        );

        actualizarTexto(
            "summary-sleep",
            horas + " horas"
        );

        actualizarBarra(
            "dashboard-sleep-progress",
            porcentajeSueno
        );

        actualizarBarra(
            "summary-sleep-bar",
            porcentajeSueno
        );

        actualizarTexto(
            "recommendation-sleep-title",
            "Mantén tu registro de descanso"
        );

        actualizarTexto(
            "recommendation-sleep-text",
            "Tu último registro fue de " + horas +
            " horas. Procura mantener horarios regulares."
        );

    } else {

        actualizarTexto(
            "recommendation-sleep-text",
            "Todavía no registras información de sueño."
        );
    }

    // ========================================
    // EJERCICIO
    // ========================================

    const ejercicio = obtenerRegistro("registroEjercicio");

    if (
        ejercicio &&
        ejercicio.duracion !== null &&
        ejercicio.duracion !== "" &&
        Number.isFinite(Number(ejercicio.duracion))
    ) {

        const minutos = Number(ejercicio.duracion);

        const porcentajeEjercicio = calcularPorcentaje(
            minutos,
            60
        );

        actualizarTexto(
            "dashboard-exercise",
            minutos + " min"
        );

        actualizarTexto(
            "dashboard-exercise-detail",
            ejercicio.tipo || "Actividad registrada"
        );

        actualizarTexto(
            "summary-exercise",
            minutos + " minutos"
        );

        actualizarBarra(
            "dashboard-exercise-progress",
            porcentajeEjercicio
        );

        actualizarBarra(
            "summary-exercise-bar",
            porcentajeEjercicio
        );

        actualizarTexto(
            "recommendation-exercise-title",
            "Continúa registrando tu actividad"
        );

        actualizarTexto(
            "recommendation-exercise-text",
            "Tu última actividad fue " +
            (ejercicio.tipo || "ejercicio") +
            " durante " + minutos + " minutos."
        );

    } else {

        actualizarTexto(
            "recommendation-exercise-text",
            "Registra tu primera actividad física."
        );
    }

    // ========================================
    // ALIMENTACIÓN
    // ========================================

    const alimentacion = obtenerRegistro(
        "registroAlimentacion"
    );

    if (
        alimentacion &&
        alimentacion.calorias !== null &&
        alimentacion.calorias !== "" &&
        Number.isFinite(Number(alimentacion.calorias))
    ) {

        const kcal = Number(alimentacion.calorias);

        actualizarTexto(
            "dashboard-food",
            kcal + " kcal"
        );

        actualizarTexto(
            "dashboard-food-detail",
            "Último registro alimentario"
        );

        actualizarTexto(
            "summary-food",
            kcal + " kcal estimadas"
        );

        // Indica existencia de registro, no cumplimiento nutricional
        actualizarBarra(
            "dashboard-food-progress",
            100
        );

        actualizarBarra(
            "summary-food-bar",
            100
        );

    } else {

        actualizarTexto(
            "dashboard-food-detail",
            "Todavía no hay registro alimentario."
        );
    }

});