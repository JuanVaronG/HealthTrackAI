// ============================================
// HEALTHTRACK AI
// INICIO DE SESIÓN CON FIREBASE
// ============================================

import { auth } from "./firebase-config.js";

import {
    signInWithEmailAndPassword,
    sendPasswordResetEmail,
    signOut,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";

// ELEMENTOS HTML

const formulario = document.getElementById("login-form");

const correo = document.getElementById("login-email");

const contrasena = document.getElementById("login-password");

const mensaje = document.getElementById("login-message");

const boton = document.getElementById("login-button");

const recuperar = document.getElementById("forgot-password");

// ============================================
// MOSTRAR MENSAJES
// ============================================

function mostrarMensaje(texto, correcto) {

    mensaje.textContent = texto;

    mensaje.style.color = correcto
        ? "#28A745"
        : "#DC3545";

}

// ============================================
// INICIAR SESIÓN
// ============================================

formulario.addEventListener("submit", async function (evento) {

    evento.preventDefault();

    const email = correo.value.trim();

    const password = contrasena.value;

    if (!email || !password) {

        mostrarMensaje(
            "Ingresa tu correo electrónico y contraseña.",
            false
        );

        return;
    }

    boton.disabled = true;

    boton.textContent = "Iniciando sesión...";

    try {

        // Autenticar con Firebase
        const credencial = await signInWithEmailAndPassword(
            auth,
            email,
            password
        );

        // Consultar estado actualizado del correo
        await credencial.user.reload();

        if (!auth.currentUser.emailVerified) {

            await signOut(auth);

            mostrarMensaje(
                "Debes verificar tu correo electrónico antes de ingresar.",
                false
            );

            return;
        }

        mostrarMensaje(
            "Inicio de sesión correcto. Redirigiendo...",
            true
        );

        // Redirigir al perfil para completar información
        window.location.replace("perfil.html");

    } catch (error) {

        console.error("Error de autenticación:", error.code);

        let texto = "No fue posible iniciar sesión.";

        if (
            error.code === "auth/invalid-credential" ||
            error.code === "auth/wrong-password" ||
            error.code === "auth/user-not-found"
        ) {

            texto = "Correo electrónico o contraseña incorrectos.";

        } else if (error.code === "auth/too-many-requests") {

            texto =
                "Demasiados intentos. Inténtalo nuevamente más tarde.";

        } else if (error.code === "auth/network-request-failed") {

            texto =
                "No hay conexión con Firebase. Revisa tu internet.";

        }

        mostrarMensaje(texto, false);

    } finally {

        boton.disabled = false;

        boton.textContent = "Iniciar sesión";

    }

});

// ============================================
// RECUPERAR CONTRASEÑA
// ============================================

recuperar.addEventListener("click", async function (evento) {

    evento.preventDefault();

    const email = correo.value.trim();

    if (!email) {

        mostrarMensaje(
            "Escribe primero tu correo electrónico para recuperar la contraseña.",
            false
        );

        correo.focus();

        return;
    }

    try {

        await sendPasswordResetEmail(auth, email);

        mostrarMensaje(
            "Si existe una cuenta asociada, recibirás instrucciones para restablecer tu contraseña.",
            true
        );

    } catch (error) {

        console.error("Error de recuperación:", error.code);

        if (error.code === "auth/invalid-email") {

            mostrarMensaje(
                "Ingresa un correo electrónico válido.",
                false
            );

        } else {

            mostrarMensaje(
                "No fue posible enviar el correo de recuperación.",
                false
            );

        }

    }

});