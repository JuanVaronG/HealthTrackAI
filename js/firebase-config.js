// ==========================================
// HEALTHTRACK AI
// CONFIGURACIÓN DE FIREBASE
// ==========================================

import { initializeApp } from
"https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";

import { getAuth } from
"https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";

// Configuración del proyecto Firebase

const firebaseConfig = {

    apiKey: "AIzaSyDX30tfSPtqG0CdTEWdHhVFNbs6GVJZW6c",

    authDomain: "healthtrackai-b7ce4.firebaseapp.com",

    projectId: "healthtrackai-b7ce4",

    storageBucket: "healthtrackai-b7ce4.firebasestorage.app",

    messagingSenderId: "1091492601654",

    appId: "1:1091492601654:web:cf9e1c7f88b963e1ee9d97",

    measurementId: "G-Z6G7YB1RR1"

};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Inicializar Authentication
const auth = getAuth(app);

// Exportar para utilizar en otros archivos
export { app, auth };