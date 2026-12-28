/* =========================================
   1. SCROLL REVEAL (MOSTRAR AL BAJAR)
   ========================================= */
const revealElements = document.querySelectorAll(".reveal");

// Si el navegador soporta IntersectionObserver, animamos al entrar en pantalla
if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target); // Solo se anima una vez
                }
            });
        },
        { threshold: 0.12 }
    );

    revealElements.forEach((el) => observer.observe(el));
} else {
    // Respaldo por si algún navegador viejo no soporta el observer
    revealElements.forEach((el) => el.classList.add("is-visible"));
}

/* =========================================
   2. PESTAÑAS INTERACTIVAS (TABS)
   ========================================= */
const tabButtons = document.querySelectorAll(".tab-btn");
const tabPanels = document.querySelectorAll(".tab-panel");

tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const targetId = button.dataset.tab;

        // Quitar estado activo de todos los botones y paneles
        tabButtons.forEach((btn) => btn.classList.remove("is-active"));
        tabPanels.forEach((panel) => panel.classList.remove("is-active"));

        // Activar el botón clickeado y su panel correspondiente
        button.classList.add("is-active");
        const activePanel = document.getElementById(targetId);
        if (activePanel) {
            activePanel.classList.add("is-active");
        }
    });
});
