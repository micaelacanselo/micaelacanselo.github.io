// Página de privacidad: solo el año del pie
const anio = document.querySelector("[data-anio]");
if (anio) anio.textContent = new Date().getFullYear();
