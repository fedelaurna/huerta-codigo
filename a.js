// Importar Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getDatabase, ref, onValue } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

// Configuración del proyecto (reemplaza con tu propia si cambia)
const firebaseConfig = {
  apiKey: "AIzaSyDXbBUDJ-ZjKG36--lPh9Po_-7n41vXMB0",
  authDomain: "huerta-2025.firebaseapp.com",
  databaseURL: "https://huerta-2025-default-rtdb.firebaseio.com",
  projectId: "huerta-2025",
  storageBucket: "huerta-2025.firebasestorage.app",
  messagingSenderId: "423826580167",
  appId: "1:423826580167:web:9f43b9effffb895d7994e2"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// Referencia a la base de datos (ruta "huerta")
const refDatos = ref(db, "huerta");

// Referencias a los elementos HTML
const tempSueloEl = document.getElementById("tempSuelo");
const humSueloEl = document.getElementById("humSuelo");
const tempAireEl = document.getElementById("tempAire");
const humAireEl = document.getElementById("humAire");
const sensorSueloBox = document.getElementById("sensorSuelo");
const sensorAireBox = document.getElementById("sensorAire");

// Escuchar cambios en tiempo real
onValue(refDatos, (snapshot) => {
  const datos = snapshot.val();
  if (!datos) {
    tempSueloEl.textContent = "No hay datos disponibles";
    return;
  }

  // Obtener el último registro
  const claves = Object.keys(datos);
  const ultima = claves[claves.length - 1];
  const lectura = datos[ultima];

  // Mostrar datos en pantalla
  tempSueloEl.textContent = `Temperatura: ${lectura.tempSuelo} °C`;
  humSueloEl.textContent = `Humedad: ${lectura.humSuelo} %`;
  tempAireEl.textContent = `Temperatura: ${lectura.tempAire} °C`;
  humAireEl.textContent = `Humedad: ${lectura.humAire} %`;

  // Cambiar color según valores
  actualizarColores(lectura);
});

// Función que evalúa los valores
function actualizarColores(lectura) {
  // Temperatura del suelo fuera de rango
  if (lectura.tempSuelo > 35 || lectura.tempSuelo < 10) {
    sensorSueloBox.className = "sensor alerta";
  } else {
    sensorSueloBox.className = "sensor normal";
  }

  // Humedad del aire fuera de rango
  if (lectura.humAire < 30 || lectura.humAire > 80) {
    sensorAireBox.className = "sensor alerta";
  } else {
    sensorAireBox.className = "sensor normal";
  }
}
