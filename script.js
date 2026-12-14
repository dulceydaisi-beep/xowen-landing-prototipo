const elementosReveal = document.querySelectorAll('.reveal');

function mostrarElemento(el) {
    el.classList.add('visible');
}

const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
            mostrarElemento(entrada.target);
            observador.unobserve(entrada.target);
        }
    });
}, {
    threshold: 0.01,
    rootMargin: '0px 0px -20px 0px'
});

elementosReveal.forEach((el) => observador.observe(el));

// Respaldo al hacer scroll por si algún elemento alto quedó a mitad de camino
window.addEventListener('scroll', () => {
    const altoVentana = window.innerHeight;
    elementosReveal.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < altoVentana - 30) {
            mostrarElemento(el);
        }
    });
});

// PESTAÑAS (TABS)
const botonesTab = document.querySelectorAll('.tab-btn');
const panelesTab = document.querySelectorAll('.tab-panel');

botonesTab.forEach((boton) => {
    boton.addEventListener('click', () => {
        const objetivo = boton.getAttribute('data-tab');

        // Quitar estado activo a todos los botones y paneles
        botonesTab.forEach((b) => b.classList.remove('active'));
        panelesTab.forEach((p) => p.classList.remove('active'));

        // Activar el botón clickeado y su panel correspondiente
        boton.classList.add('active');
        const panelActivo = document.getElementById(`tab-${objetivo}`);
        if (panelActivo) {
            panelActivo.classList.add('active');
        }
    });
});