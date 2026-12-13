// HealthTrack AI
// Registro de hábitos alimenticios

document.addEventListener("DOMContentLoaded", function () {

    const formulario = document.getElementById("food-form");

    const desayuno = document.getElementById("food-breakfast");
    const almuerzo = document.getElementById("food-lunch");
    const cena = document.getElementById("food-dinner");
    const calorias = document.getElementById("food-calories");

    const mensaje = document.getElementById("food-message");

    // Recuperar información guardada anteriormente
    const registroGuardado = localStorage.getItem("registroAlimentacion");

    if (registroGuardado) {

        try {

            const datos = JSON.parse(registroGuardado);

            desayuno.value = datos.desayuno;
            almuerzo.value = datos.almuerzo;
            cena.value = datos.cena;
            calorias.value = datos.calorias;

        } catch (error) {

            console.error(
                "Error al recuperar el registro alimentario:",
                error
            );

        }
    }

    // Guardar los datos del formulario
    formulario.addEventListener("submit", function (evento) {

        evento.preventDefault();

        const desayunoRegistrado = desayuno.value.trim();
        const almuerzoRegistrado = almuerzo.value.trim();
        const cenaRegistrada = cena.value.trim();

        const kcal = Number(calorias.value);

        // Validar comidas
        if (
            desayunoRegistrado.length === 0 ||
            almuerzoRegistrado.length === 0 ||
            cenaRegistrada.length === 0
        ) {

            mostrarMensaje(
                "Debes completar todos los campos de alimentación.",
                false
            );

            return;
        }

        // Validar calorías
        if (
            calorias.value.trim() === "" ||
            !Number.isInteger(kcal) ||
            kcal < 0 ||
            kcal > 20000
        ) {

            mostrarMensaje(
                "Ingresa una cantidad de calorías válida.",
                false
            );

            return;
        }

        // Crear registro
        const registro = {

            desayuno: desayunoRegistrado,
            almuerzo: almuerzoRegistrado,
            cena: cenaRegistrada,
            calorias: kcal,
            fecha: new Date().toISOString()

        };

        // Guardar información
        try {

            localStorage.setItem(
                "registroAlimentacion",
                JSON.stringify(registro)
            );

            mostrarMensaje(
                "¡Registro alimentario guardado correctamente!",
                true
            );

        } catch (error) {

            mostrarMensaje(
                "No fue posible guardar la información.",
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