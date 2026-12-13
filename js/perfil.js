// ============================================
// HEALTHTRACK AI - PERFIL DE USUARIO
// ============================================

document.addEventListener("DOMContentLoaded", function () {

    const formulario = document.getElementById("profile-form");

    const nombre = document.getElementById("profile-name");
    const edad = document.getElementById("profile-age");
    const peso = document.getElementById("profile-weight");
    const meta = document.getElementById("profile-goal");

    const mensaje = document.getElementById("profile-message");

    const nombreVisible = document.getElementById(
        "profile-display-name"
    );

    const fotoInput = document.getElementById(
        "profile-photo-input"
    );

    const fotoImagen = document.getElementById(
        "profile-image"
    );

    const fotoPlaceholder = document.getElementById(
        "photo-placeholder"
    );

    const botonConfiguracion = document.getElementById(
        "profile-settings"
    );

    const botonHistorial = document.getElementById(
        "profile-history"
    );

    const panelHistorial = document.getElementById(
        "history-panel"
    );

    const contenidoHistorial = document.getElementById(
        "profile-history-content"
    );

    const CLAVE_PERFIL = "perfilHealthTrack";
    const CLAVE_FOTO = "fotoPerfilHealthTrack";

    // Mostrar mensajes
    function mostrarMensaje(texto, correcto) {

        mensaje.textContent = texto;

        mensaje.style.color = correcto
            ? "#28A745"
            : "#DC3545";
    }

    // Recuperar registros JSON
    function obtenerRegistro(clave) {

        try {

            const guardado = localStorage.getItem(clave);

            return guardado ? JSON.parse(guardado) : null;

        } catch (error) {

            console.error("Error al recuperar:", clave, error);

            return null;
        }
    }

    // ========================================
    // CARGAR INFORMACIÓN GUARDADA
    // ========================================

    const perfilGuardado = obtenerRegistro(CLAVE_PERFIL);

    if (perfilGuardado) {

        nombre.value = perfilGuardado.nombre || "";
        edad.value = perfilGuardado.edad ?? "";
        peso.value = perfilGuardado.peso ?? "";
        meta.value = perfilGuardado.meta || "";

        nombreVisible.textContent =
            perfilGuardado.nombre || "Tu perfil";
    }

    // ========================================
    // GUARDAR INFORMACIÓN PERSONAL
    // ========================================

    formulario.addEventListener("submit", function (evento) {

        evento.preventDefault();

        const nombreIngresado = nombre.value.trim();
        const edadIngresada = Number(edad.value);
        const pesoIngresado = Number(peso.value);
        const metaIngresada = meta.value.trim();

        if (!nombreIngresado || !metaIngresada) {

            mostrarMensaje(
                "Completa tu nombre y tu meta personal.",
                false
            );

            return;
        }

        if (
            !Number.isInteger(edadIngresada) ||
            edadIngresada < 1 ||
            edadIngresada > 120
        ) {

            mostrarMensaje(
                "Ingresa una edad válida.",
                false
            );

            return;
        }

        if (
            !Number.isFinite(pesoIngresado) ||
            pesoIngresado < 1 ||
            pesoIngresado > 500
        ) {

            mostrarMensaje(
                "Ingresa un peso válido.",
                false
            );

            return;
        }

        const perfil = {

            nombre: nombreIngresado,
            edad: edadIngresada,
            peso: pesoIngresado,
            meta: metaIngresada,
            fechaActualizacion: new Date().toISOString()

        };

        try {

            localStorage.setItem(
                CLAVE_PERFIL,
                JSON.stringify(perfil)
            );

            nombreVisible.textContent = nombreIngresado;

            mostrarMensaje(
                "¡Perfil actualizado correctamente!",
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

    // ========================================
    // FOTOGRAFÍA DE PERFIL
    // ========================================

    function mostrarFotografia(origen) {

        fotoImagen.src = origen;

        fotoImagen.hidden = false;

        fotoPlaceholder.hidden = true;
    }

    const fotoGuardada = localStorage.getItem(CLAVE_FOTO);

    if (fotoGuardada) {

        mostrarFotografia(fotoGuardada);
    }

    fotoInput.addEventListener("change", function () {

        const archivo = fotoInput.files[0];

        if (!archivo) {
            return;
        }

        const tiposPermitidos = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        if (!tiposPermitidos.includes(archivo.type)) {

            mostrarMensaje(
                "Selecciona una imagen JPG, PNG o WebP.",
                false
            );

            fotoInput.value = "";

            return;
        }

        // Tamaño máximo de 1 MB
        if (archivo.size > 1024 * 1024) {

            mostrarMensaje(
                "La imagen debe pesar máximo 1 MB.",
                false
            );

            fotoInput.value = "";

            return;
        }

        const lector = new FileReader();

        lector.onload = function (evento) {

            const imagenBase64 = evento.target.result;

            try {

                localStorage.setItem(
                    CLAVE_FOTO,
                    imagenBase64
                );

                mostrarFotografia(imagenBase64);

                mostrarMensaje(
                    "¡Fotografía guardada correctamente!",
                    true
                );

            } catch (error) {

                mostrarMensaje(
                    "No fue posible guardar la imagen. Prueba con una fotografía más pequeña.",
                    false
                );

                console.error(error);
            }

        };

        lector.onerror = function () {

            mostrarMensaje(
                "No se pudo leer la fotografía.",
                false
            );
        };

        lector.readAsDataURL(archivo);

    });

    // ========================================
    // CONFIGURACIÓN
    // ========================================

    botonConfiguracion.addEventListener("click", function () {

        formulario.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

        nombre.focus({
            preventScroll: true
        });

    });

    // ========================================
    // CONSULTAR ÚLTIMOS REGISTROS
    // ========================================

    function agregarRegistro(titulo, descripcion) {

        const tarjeta = document.createElement("div");

        tarjeta.className = "profile-history-item";

        const encabezado = document.createElement("h3");

        encabezado.textContent = titulo;

        const detalle = document.createElement("p");

        detalle.textContent = descripcion;

        tarjeta.appendChild(encabezado);
        tarjeta.appendChild(detalle);

        contenidoHistorial.appendChild(tarjeta);
    }

    botonHistorial.addEventListener("click", function () {

        panelHistorial.hidden = !panelHistorial.hidden;

        if (panelHistorial.hidden) {
            return;
        }

        contenidoHistorial.replaceChildren();

        // Hidratación
        const vasos = Number(
            localStorage.getItem("vasosConsumidos")
        );

        const fechaHidratacion = localStorage.getItem(
            "fechaHidratacion"
        );

        const hoy = new Date();

        const fechaLocal = [
            hoy.getFullYear(),
            String(hoy.getMonth() + 1).padStart(2, "0"),
            String(hoy.getDate()).padStart(2, "0")
        ].join("-");

        if (
            fechaHidratacion === fechaLocal &&
            Number.isInteger(vasos) &&
            vasos >= 0 &&
            vasos <= 8
        ) {

            agregarRegistro(
                "💧 Hidratación",
                vasos + " de 8 vasos registrados hoy."
            );

        } else {

            agregarRegistro(
                "💧 Hidratación",
                "Sin registros de hidratación para hoy."
            );
        }

        // Sueño
        const sueno = obtenerRegistro("registroSueno");

        agregarRegistro(
            "🌙 Sueño",
            sueno
                ? sueno.horas + " horas. Calidad: " + sueno.calidad
                : "Sin registros disponibles."
        );

        // Ejercicio
        const ejercicio = obtenerRegistro("registroEjercicio");

        agregarRegistro(
            "🏃 Ejercicio",
            ejercicio
                ? ejercicio.tipo + ": " +
                  ejercicio.duracion + " minutos."
                : "Sin registros disponibles."
        );

        // Alimentación
        const alimentacion = obtenerRegistro(
            "registroAlimentacion"
        );

        agregarRegistro(
            "🍎 Alimentación",
            alimentacion
                ? alimentacion.calorias +
                  " kcal estimadas registradas."
                : "Sin registros disponibles."
        );

        panelHistorial.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

});