// HealthTrack AI
// Registro de hábitos de sueño

document.addEventListener("DOMContentLoaded", function () {

    const formulario = document.getElementById("sleep-form");

    const horas = document.getElementById("sleep-hours");
    const calidad = document.getElementById("sleep-quality");
    const dormir = document.getElementById("sleep-start");
    const despertar = document.getElementById("sleep-end");

    const mensaje = document.getElementById("sleep-message");

    // Recuperar información guardada anteriormente
    const registroGuardado = localStorage.getItem("registroSueno");

    if (registroGuardado) {

        try {
            const datos = JSON.parse(registroGuardado);

            horas.value = datos.horas;
            calidad.value = datos.calidad;
            dormir.value = datos.dormir;
            despertar.value = datos.despertar;

        } catch (error) {
            console.error("No se pudo recuperar el registro:", error);
        }
    }

    // Guardar información al enviar el formulario
    formulario.addEventListener("submit", function (evento) {

        evento.preventDefault();

        const horasRegistradas = Number(horas.value);

        // Validar cantidad de horas
        if (
            !Number.isFinite(horasRegistradas) ||
            horasRegistradas <= 0 ||
            horasRegistradas > 24
        ) {

            mensaje.textContent =
                "Ingresa una cantidad de horas válida, mayor que 0 y hasta 24.";

            mensaje.style.color = "#DC3545";

            return;
        }

        // Crear objeto con los datos del usuario
        const registro = {

            horas: horasRegistradas,
            calidad: calidad.value,
            dormir: dormir.value,
            despertar: despertar.value,
            fecha: new Date().toISOString()

        };

        // Guardar en el navegador
        try {

            localStorage.setItem(
                "registroSueno",
                JSON.stringify(registro)
            );

            mensaje.textContent =
                "¡Registro de sueño guardado correctamente!";

            mensaje.style.color = "#28A745";

        } catch (error) {

            mensaje.textContent =
                "No fue posible guardar el registro en este navegador.";

            mensaje.style.color = "#DC3545";

            console.error(error);
        }

    });

});