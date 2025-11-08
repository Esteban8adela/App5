// Archivo: firebaseConfig.ts

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// BORRA ESTA LÍNEA DE ANALYTICS, NO LA NECESITAS
// import { getAnalytics } from "firebase/analytics"; 

// 🔥 AGREGA ESTA LÍNEA PARA IMPORTAR FIRESTORE 🔥
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// (Aquí va tu configuración que ya pegaste, eso está bien)
const firebaseConfig = {
  apiKey: "AIzaSyCUW_PiIbF6rzcT5q0dsVMNBTBT6KQ6gsY",
  authDomain: "actividad5-2703d.firebaseapp.com",
  projectId: "actividad5-2703d",
  storageBucket: "actividad5-2703d.firebasestorage.app",
  messagingSenderId: "717248940263",
  appId: "1:717248940263:web:d32d1c4957eda40427ba42",
  measurementId: "G-9PDSHH01HQ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// BORRA ESTA LÍNEA DE ANALYTICS
// const analytics = getAnalytics(app);

// 🔥 AGREGA ESTA LÍNEA PARA CREAR Y EXPORTAR LA BASE DE DATOS 🔥
export const db = getFirestore(app);