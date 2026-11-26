// Google Analytics 4 (G-QEED8VG91Y).
// La etiqueta de Google (gtag.js) va escrita en el <head> de cada página, así Search Console la encuentra.
// Acá va la configuración, en un archivo aparte porque la regla de seguridad no permite código suelto en la página.
const ID_ANALYTICS = "G-QEED8VG91Y";

window.dataLayer = window.dataLayer || [];
window.gtag = function () {
  window.dataLayer.push(arguments);
};
window.gtag("js", new Date());
window.gtag("config", ID_ANALYTICS);

// Cuenta los clics en WhatsApp como un evento propio
document.addEventListener("click", (e) => {
  const enlace = e.target.closest('a[href*="wa.me"]');
  if (enlace) window.gtag("event", "clic_whatsapp", { pagina: location.pathname });
});
