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
/* =========================================
   3. BARRA DE PROGRESO AL HACER SCROLL
   ========================================= */
const scrollProgress = document.querySelector(".scroll-progress");

if (scrollProgress) {
    window.addEventListener("scroll", () => {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
        scrollProgress.style.width = `${Math.min(100, Math.max(0, pct))}%`;
    });
}

/* =========================================
   4. ALTERNAR TEMA (GTA / RED DEAD)
   ========================================= */
const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {
    const syncThemeLabel = () => {
        const current = document.body.dataset.theme === "reddead" ? "RED DEAD" : "GTA";
        themeToggle.textContent = `TEMA: ${current}`;
    };

    syncThemeLabel();

    themeToggle.addEventListener("click", () => {
        const nextTheme = document.body.dataset.theme === "reddead" ? "gta" : "reddead";
        document.body.dataset.theme = nextTheme;
        syncThemeLabel();
    });
}

/* =========================================
   5. LIGHTBOX EN GALERÍA
   ========================================= */
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxClose = document.getElementById("lightboxClose");

if (lightbox && lightboxImg && lightboxClose) {
    document.querySelectorAll(".gallery-item img").forEach((img) => {
        img.addEventListener("click", () => {
            lightboxImg.src = img.src;
            lightboxImg.alt = img.alt;
            lightbox.classList.add("is-open");
            lightbox.setAttribute("aria-hidden", "false");
        });
    });

    const closeLightbox = () => {
        lightbox.classList.remove("is-open");
        lightbox.setAttribute("aria-hidden", "true");
    };

    lightboxClose.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) closeLightbox();
    });
}
const galleryImgs = Array.from(document.querySelectorAll(".gallery-item img"));
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");
let currentImgIndex = 0;

const showLightboxAt = (index) => {
    if (!galleryImgs.length || !lightbox || !lightboxImg) return;
    currentImgIndex = (index + galleryImgs.length) % galleryImgs.length;
    const img = galleryImgs[currentImgIndex];
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
};

galleryImgs.forEach((img, idx) => {
    img.addEventListener("click", () => showLightboxAt(idx));
});

if (lightboxPrev) {
    lightboxPrev.addEventListener("click", (e) => {
        e.stopPropagation();
        showLightboxAt(currentImgIndex - 1);
    });
}

if (lightboxNext) {
    lightboxNext.addEventListener("click", (e) => {
        e.stopPropagation();
        showLightboxAt(currentImgIndex + 1);
    });
}

document.addEventListener("keydown", (e) => {
    if (!lightbox || !lightbox.classList.contains("is-open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") showLightboxAt(currentImgIndex - 1);
    if (e.key === "ArrowRight") showLightboxAt(currentImgIndex + 1);
});
/* =========================================
   6. MENÚS DESPLEGABLES + LUPA / PERFIL
   ========================================= */
const dropdownItems = document.querySelectorAll(".nav-item.has-dropdown");

dropdownItems.forEach((item) => {
    const trigger = item.querySelector(".nav-trigger");
    if (!trigger) return;

    trigger.addEventListener("click", (e) => {
        e.stopPropagation();
        const willOpen = !item.classList.contains("is-open");

        dropdownItems.forEach((other) => {
            other.classList.remove("is-open");
            const t = other.querySelector(".nav-trigger");
            if (t) t.setAttribute("aria-expanded", "false");
        });

        item.classList.toggle("is-open", willOpen);
        trigger.setAttribute("aria-expanded", String(willOpen));
    });
});

document.addEventListener("click", () => {
    dropdownItems.forEach((item) => {
        item.classList.remove("is-open");
        const t = item.querySelector(".nav-trigger");
        if (t) t.setAttribute("aria-expanded", "false");
    });
});

const searchBtn = document.getElementById("searchBtn");
const loginBtn = document.getElementById("loginBtn");

if (searchBtn) {
    searchBtn.addEventListener("click", () => {
        alert("Placeholder: Buscador de la plantilla (sin backend todavía).");
    });
}

if (loginBtn) {
    loginBtn.addEventListener("click", () => {
        alert("Placeholder: Inicio de sesión / cuenta (sin backend todavía).");
    });
}
