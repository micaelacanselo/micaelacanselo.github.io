// Google Analytics 4. Reemplazá el ID de abajo por el tuyo (empieza con G-).
// Mientras diga G-XXXXXXXXXX no se carga nada.
const ID_ANALYTICS = "G-QEED8VG91Y";

if (/^G-[A-Z0-9]+$/.test(ID_ANALYTICS) && ID_ANALYTICS !== "G-XXXXXXXXXX") {
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${ID_ANALYTICS}`;
  document.head.appendChild(script);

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
}
