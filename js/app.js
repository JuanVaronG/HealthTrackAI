// ============================================
// HEALTHTRACK AI
// MÓDULO DE HIDRATACIÓN
// ============================================

// Meta diaria
const META_DIARIA = 8;

// Claves utilizadas en localStorage
const CLAVE_VASOS = "vasosConsumidos";
const CLAVE_FECHA = "fechaHidratacion";

// Elementos HTML
const contador = document.getElementById("water-counter");
const barra = document.getElementById("progress-water");
const botonAgregar = document.getElementById("water-btn");
const botonQuitar = document.getElementById("remove-water-btn");
const botonReiniciar = document.getElementById("reset-water-btn");
const mensaje = document.getElementById("water-message");

const progresoAccesible = document.getElementById(
    "water-progress-accessible"
);

// Obtener los ocho indicadores
const vasos = [];

for (let i = 1; i <= META_DIARIA; i++) {
    vasos.push(document.getElementById("glass" + i));
}

// ============================================
// FECHA LOCAL
// ============================================

function obtenerFechaActual() {

    const hoy = new Date();

    const anio = hoy.getFullYear();

    const mes = String(
        hoy.getMonth() + 1
    ).padStart(2, "0");

    const dia = String(
        hoy.getDate()
    ).padStart(2, "0");

    return `${anio}-${mes}-${dia}`;
}

// ============================================
// RECUPERAR PROGRESO
// ============================================

function cargarProgreso() {

    const fechaActual = obtenerFechaActual();

    const fechaGuardada = localStorage.getItem(CLAVE_FECHA);

    // Si cambió el día, reiniciar el progreso
    if (fechaGuardada !== fechaActual) {

        localStorage.setItem(CLAVE_FECHA, fechaActual);

        localStorage.setItem(CLAVE_VASOS, "0");

        return 0;
    }

    const valorGuardado = localStorage.getItem(CLAVE_VASOS);

    const valor = Number(valorGuardado);

    // Validar que el valor almacenado sea correcto
    if (
        valorGuardado === null ||
        !Number.isInteger(valor) ||
        valor < 0 ||
        valor > META_DIARIA
    ) {
        return 0;
    }

    return valor;
}

// Estado inicial
let vasosConsumidos = cargarProgreso();

// ============================================
// GUARDAR PROGRESO
// ============================================

function guardarProgreso() {

    localStorage.setItem(
        CLAVE_VASOS,
        String(vasosConsumidos)
    );

    localStorage.setItem(
        CLAVE_FECHA,
        obtenerFechaActual()
    );
}

// ============================================
// ACTUALIZAR PANTALLA
// ============================================

function actualizarPantalla() {

    // Actualizar contador
    contador.textContent =
        `${vasosConsumidos}/${META_DIARIA} completado`;

    // Calcular porcentaje
    const porcentaje =
        (vasosConsumidos / META_DIARIA) * 100;

    // Actualizar barra
    barra.style.width = porcentaje + "%";

    // Actualizar accesibilidad
    progresoAccesible.setAttribute(
        "aria-valuenow",
        String(porcentaje)
    );

    // Actualizar los ocho vasos
    vasos.forEach(function (vaso, indice) {

        if (indice < vasosConsumidos) {

            vaso.textContent = "💧";

            vaso.className = "glass";

        } else {

            vaso.textContent = "";

            vaso.className = "glass-empty";

        }

    });

    // Estado del botón Agregar
    if (vasosConsumidos >= META_DIARIA) {

        botonAgregar.textContent = "Meta completada";

        botonAgregar.disabled = true;

        mensaje.textContent =
            "¡Muy bien! Has completado tu meta de hoy.";

    } else {

        botonAgregar.textContent = "Agregar vaso";

        botonAgregar.disabled = false;

        const faltantes = META_DIARIA - vasosConsumidos;

        if (faltantes === 1) {

            mensaje.textContent =
                "Te falta 1 vaso para completar tu meta.";

        } else {

            mensaje.textContent =
                `Te faltan ${faltantes} vasos para completar tu meta.`;

        }
    }

    // Estado del botón Quitar
    botonQuitar.disabled = vasosConsumidos === 0;

    // Guardar los cambios
    guardarProgreso();
}

// ============================================
// AGREGAR VASO
// ============================================

botonAgregar.addEventListener("click", function () {

    verificarCambioDeDia();

    if (vasosConsumidos < META_DIARIA) {

        vasosConsumidos++;

        actualizarPantalla();

    }

});

// ============================================
// QUITAR VASO
// ============================================

botonQuitar.addEventListener("click", function () {

    verificarCambioDeDia();

    if (vasosConsumidos > 0) {

        vasosConsumidos--;

        actualizarPantalla();

    }

});

// ============================================
// REINICIAR PROGRESO
// ============================================

botonReiniciar.addEventListener("click", function () {

    const confirmar = confirm(
        "¿Deseas reiniciar tu progreso de hidratación de hoy?"
    );

    if (confirmar) {

        vasosConsumidos = 0;

        actualizarPantalla();

    }

});

// ============================================
// VERIFICAR CAMBIO DE DÍA
// ============================================

function verificarCambioDeDia() {

    const fechaActual = obtenerFechaActual();

    const fechaGuardada = localStorage.getItem(CLAVE_FECHA);

    if (fechaActual !== fechaGuardada) {

        vasosConsumidos = 0;

        actualizarPantalla();

    }
}

// ============================================
// INICIAR APLICACIÓN
// ============================================

actualizarPantalla();

// Verificar la fecha al regresar a la pestaña
document.addEventListener("visibilitychange", function () {

    if (!document.hidden) {

        verificarCambioDeDia();

    }

});

// Verificar periódicamente el cambio de fecha
setInterval(verificarCambioDeDia, 60000);