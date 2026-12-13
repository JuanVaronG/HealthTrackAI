// HealthTrack AI
// Registro de actividad física

document.addEventListener("DOMContentLoaded", function () {

    const formulario = document.getElementById("exercise-form");

    const tipo = document.getElementById("exercise-type");
    const duracion = document.getElementById("exercise-duration");
    const calorias = document.getElementById("exercise-calories");

    const mensaje = document.getElementById("exercise-message");

    // Recuperar información guardada
    const registroGuardado = localStorage.getItem("registroEjercicio");

    if (registroGuardado) {

        try {

            const datos = JSON.parse(registroGuardado);

            tipo.value = datos.tipo;
            duracion.value = datos.duracion;
            calorias.value = datos.calorias;

        } catch (error) {

            console.error(
                "Error al recuperar el ejercicio:",
                error
            );

        }
    }

    // Guardar los datos del formulario
    formulario.addEventListener("submit", function (evento) {

        evento.preventDefault();

        const actividad = tipo.value.trim();
        const minutos = Number(duracion.value);
        const kcal = Number(calorias.value);

        // Validar el tipo de actividad
        if (actividad.length === 0) {

            mostrarMensaje(
                "Debes ingresar el tipo de ejercicio.",
                false
            );

            return;
        }

        // Validar duración
        if (
            !Number.isInteger(minutos) ||
            minutos < 1 ||
            minutos > 1440
        ) {

            mostrarMensaje(
                "Ingresa una duración válida entre 1 y 1440 minutos.",
                false
            );

            return;
        }

        // Validar calorías
        if (
            !Number.isInteger(kcal) ||
            kcal < 0 ||
            kcal > 10000
        ) {

            mostrarMensaje(
                "Ingresa un valor de calorías válido.",
                false
            );

            return;
        }

        // Crear registro
        const registro = {

            tipo: actividad,
            duracion: minutos,
            calorias: kcal,
            fecha: new Date().toISOString()

        };

        // Guardar en el navegador
        try {

            localStorage.setItem(
                "registroEjercicio",
                JSON.stringify(registro)
            );

            mostrarMensaje(
                "¡Actividad física guardada correctamente!",
                true
            );

        } catch (error) {

            mostrarMensaje(
                "No fue posible guardar el registro.",
                false
            );

            console.error(error);

        }

    });

    // Mostrar mensajes de confirmación o error
    function mostrarMensaje(texto, correcto) {

        mensaje.textContent = texto;

        mensaje.style.color = correcto
            ? "#28A745"
            : "#DC3545";

    }

});