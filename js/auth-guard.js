import { auth } from "./firebase-config.js";

import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";

// Ocultar el contenido privado mientras se comprueba la sesión
document.documentElement.style.visibility = "hidden";

onAuthStateChanged(auth, async (usuario) => {

    if (!usuario) {
        window.location.replace("login.html");
        return;
    }

    try {
        await usuario.reload();

        if (!auth.currentUser?.emailVerified) {
            await signOut(auth);
            window.location.replace("login.html");
            return;
        }

        // Sesión válida
        document.documentElement.style.visibility = "visible";

    } catch (error) {
        console.error("Error al comprobar la sesión:", error);
        await signOut(auth);
        window.location.replace("login.html");
    }

});

// Cierre de sesión real
document.addEventListener("click", async (evento) => {

    const enlace = evento.target.closest("[data-logout]");

    if (!enlace) return;

    evento.preventDefault();

    try {
        await signOut(auth);
        window.location.replace("login.html");
    } catch (error) {
        console.error("No se pudo cerrar sesión:", error);
        alert("No fue posible cerrar sesión. Inténtalo nuevamente.");
    }

});