/* =========================================================
   DRA. HELENA MONTEIRO — ESTÚDIO DE ODONTOLOGIA (MODELO 2)
   Filtro de Especialidades, FAQ Accordion, Cópia e WhatsApp
   ========================================================= */

const HELENA_WHATSAPP = "5511974102200";

function openHelenaWhatsApp(message) {
    const url = `https://wa.me/${HELENA_WHATSAPP}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener");
}

function showHelenaToast(text) {
    const area = document.getElementById("toast-area");
    if (!area) return;
    const t = document.createElement("div");
    t.className = "m2-toast";
    t.textContent = text;
    area.appendChild(t);
    setTimeout(() => {
        t.style.opacity = "0";
        t.style.transition = "opacity 0.25s ease";
        setTimeout(() => t.remove(), 260);
    }, 2800);
}

document.addEventListener("DOMContentLoaded", () => {
    // Sombra do header ao rolar
    const header = document.getElementById("site-header");
    window.addEventListener("scroll", () => {
        header?.classList.toggle("scrolled", window.scrollY > 20);
    });

    // Menu mobile
    const nav = document.getElementById("site-nav");
    document.getElementById("burger-btn")?.addEventListener("click", () => nav?.classList.add("open"));
    document.getElementById("nav-close")?.addEventListener("click", () => nav?.classList.remove("open"));
    document.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", () => nav?.classList.remove("open"));
    });

    // Filtro rápido de especialidades
    const tabs = document.querySelectorAll(".f-tab");
    const cards = document.querySelectorAll("#treatments-list .treatment-row");

    tabs.forEach(tab => {
        tab.addEventListener("click", () => {
            const filter = tab.dataset.filter;
            tabs.forEach(t => {
                const active = t === tab;
                t.classList.toggle("active", active);
                t.setAttribute("aria-selected", active ? "true" : "false");
            });

            cards.forEach(card => {
                const show = filter === "all" || card.dataset.cat === filter;
                card.classList.toggle("hidden", !show);
            });
        });
    });

    // FAQ Accordion
    document.querySelectorAll(".faq-q").forEach(btn => {
        btn.addEventListener("click", () => {
            const item = btn.closest(".faq-item");
            const isOpen = item.classList.contains("open");
            document.querySelectorAll(".faq-item").forEach(i => {
                i.classList.remove("open");
                i.querySelector(".faq-q")?.setAttribute("aria-expanded", "false");
            });
            if (!isOpen) {
                item.classList.add("open");
                btn.setAttribute("aria-expanded", "true");
            }
        });
    });

    // Formulário de retorno rápido
    document.getElementById("helena-quick-form")?.addEventListener("submit", e => {
        e.preventDefault();
        const name = document.getElementById("h-name").value.trim();
        const phone = document.getElementById("h-phone").value.trim();
        const topic = document.getElementById("h-topic").value;

        if (!name || !phone) {
            showHelenaToast("Informe seu nome e WhatsApp para solicitar horário.");
            return;
        }

        const msg =
            `Olá Dra. Helena Monteiro! Meu nome é ${name} (${phone}).\n` +
            `Gostaria de agendar horário para: ${topic}.`;

        showHelenaToast("Abrindo WhatsApp do estúdio...");
        e.target.reset();
        setTimeout(() => openHelenaWhatsApp(msg), 450);
    });

    // Copiar endereço / e-mail
    document.querySelectorAll(".copy-trigger").forEach(btn => {
        btn.addEventListener("click", () => {
            const val = btn.dataset.copy;
            if (val && navigator.clipboard) {
                navigator.clipboard.writeText(val).then(() => showHelenaToast(`Copiado: ${val}`));
            }
        });
    });
});
