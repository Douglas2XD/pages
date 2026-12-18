/* =========================================================
   DRA. CAMILA FERRAZ — ODONTOLOGIA
   Interações simples de contato rápido, cópia e menu mobile
   ========================================================= */

const CLINIC_WHATSAPP = "5511988223344";

function openClinicWhatsApp(message) {
    const url = `https://wa.me/${CLINIC_WHATSAPP}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener");
}

function showClinicToast(text) {
    const box = document.getElementById("toast-box");
    if (!box) return;
    const item = document.createElement("div");
    item.className = "toast";
    item.textContent = text;
    box.appendChild(item);
    setTimeout(() => {
        item.style.opacity = "0";
        item.style.transition = "opacity 0.25s ease";
        setTimeout(() => item.remove(), 260);
    }, 2800);
}

document.addEventListener("DOMContentLoaded", () => {
    // Sombra suave no header ao rolar
    const header = document.getElementById("header");
    window.addEventListener("scroll", () => {
        header?.classList.toggle("scrolled", window.scrollY > 20);
    });

    // Menu mobile
    const navMenu = document.getElementById("nav-menu");
    document.getElementById("menu-btn")?.addEventListener("click", () => navMenu?.classList.add("open"));
    document.getElementById("nav-close")?.addEventListener("click", () => navMenu?.classList.remove("open"));
    document.querySelectorAll(".nav__link").forEach(link => {
        link.addEventListener("click", () => navMenu?.classList.remove("open"));
    });

    // Formulário rápido -> envia direto pro WhatsApp
    document.getElementById("quick-contact-form")?.addEventListener("submit", e => {
        e.preventDefault();
        const name = document.getElementById("patient-name").value.trim();
        const phone = document.getElementById("patient-phone").value.trim();
        const service = document.getElementById("patient-service").value;

        if (!name || !phone) {
            showClinicToast("Preencha seu nome e WhatsApp para agendar.");
            return;
        }

        const msg =
            `Olá Dra. Camila Ferraz! Sou ${name} (${phone}).\n` +
            `Gostaria de agendar uma avaliação para: ${service}.`;

        showClinicToast("Abrindo WhatsApp para concluir seu agendamento...");
        e.target.reset();
        setTimeout(() => openClinicWhatsApp(msg), 450);
    });

    // Copiar e-mail ou endereço ao clicar
    document.querySelectorAll(".copyable").forEach(btn => {
        btn.addEventListener("click", () => {
            const val = btn.dataset.copy;
            if (val && navigator.clipboard) {
                navigator.clipboard.writeText(val).then(() => {
                    showClinicToast(`Copiado: ${val}`);
                });
            }
        });
    });
});
