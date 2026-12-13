// ============================================
// HEALTHTRACK AI
// REGISTRO DE USUARIOS CON FIREBASE
// ============================================

import { auth } from "./firebase-config.js";

import {
    createUserWithEmailAndPassword,
    sendEmailVerification,
    signOut
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";

const formulario = document.getElementById("register-form");

const correo = document.getElementById("register-email");
const contrasena = document.getElementById("register-password");
const confirmar = document.getElementById("register-confirm");

const mensaje = document.getElementById("register-message");
const boton = document.getElementById("register-button");

formulario.addEventListener("submit", async function (evento) {

    evento.preventDefault();

    const email = correo.value.trim();
    const password = contrasena.value;
    const passwordConfirm = confirmar.value;

    if (password.length < 8) {

        mostrarMensaje(
            "La contraseña debe tener al menos 8 caracteres.",
            false
        );

        return;
    }

    if (password !== passwordConfirm) {

        mostrarMensaje(
            "Las contraseñas no coinciden.",
            false
        );

        return;
    }

    boton.disabled = true;
    boton.textContent = "Creando cuenta...";

    try {

        const credencial = await createUserWithEmailAndPassword(
            auth,
            email,
            password
        );

        await sendEmailVerification(credencial.user);

        // Cerrar la sesión inicial hasta verificar el correo
        await signOut(auth);

        mostrarMensaje(
            "Cuenta creada. Revisa tu correo y verifica tu dirección antes de iniciar sesión.",
            true
        );

        formulario.reset();

    } catch (error) {

        console.error("Error de registro:", error.code);

        let texto = "No fue posible crear la cuenta.";

        if (error.code === "auth/email-already-in-use") {
            texto = "Este correo ya tiene una cuenta registrada.";
        }

        if (error.code === "auth/invalid-email") {
            texto = "Ingresa un correo electrónico válido.";
        }

        if (error.code === "auth/weak-password") {
            texto = "La contraseña no cumple los requisitos de seguridad.";
        }

        if (error.code === "auth/operation-not-allowed") {
            texto = "El registro por correo no está habilitado en Firebase.";
        }

        mostrarMensaje(texto, false);

    } finally {

        boton.disabled = false;
        boton.textContent = "Crear cuenta";

    }

});

function mostrarMensaje(texto, correcto) {

    mensaje.textContent = texto;

    mensaje.style.color = correcto
        ? "#28A745"
        : "#DC3545";

}