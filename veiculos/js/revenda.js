/* =========================================================
   VELOX MOTORS — CATÁLOGO DE CARROS & MOTOS SEMINOVOS
   Filtros por Tipo (Carros/Motos), Subcategoria, Preço, Modal e Simulador
   ========================================================= */

const DEALER_WHATSAPP = "5511987654321";

const INVENTORY = [
    // ================= CARROS =================
    {
        id: "civic-touring-2022",
        type: "carro",
        subcat: "Sedã",
        brand: "Honda",
        model: "Civic Touring 1.5 Turbo",
        version: "CVT 7 marchas • Teto Solar • Bancos em Couro",
        year: "2022/2022",
        yearNum: 2022,
        price: 154900,
        km: 38400,
        promoBadge: "Único Dono",
        image: "images/revenda/civic-touring.jpg",
        spec1Label: "Motor",
        spec1Val: "1.5 Turbo 173cv",
        spec2Label: "Câmbio",
        spec2Val: "Automático CVT",
        spec3Label: "Combustível",
        spec3Val: "Gasolina",
        spec4Label: "Quilometragem",
        spec4Val: "38.400 km",
        color: "Prata Platinum",
        plateEnd: "Final 3",
        description: "Honda Civic Touring impecável, todas as revisões feitas na concessionária Honda, teto solar elétrico, carregador por indução, som premium e laudo cautelar 100% aprovado.",
        highlights: ["Laudo Cautelar Aprovado", "IPVA 2026 Pago", "Manual e Chave Reserva", "Garantia 1 Ano"],
        options: [
            "Teto Solar Elétrico",
            "Faróis Full LED",
            "Bancos em Couro Elétricos",
            "Apple CarPlay & Android Auto",
            "Câmera de Ponto Cego LaneWatch",
            "Ar-Condicionado Dual Zone",
            "Partida Remota na Chave",
            "Rodas Liga Leve Aro 17\""
        ]
    },
    {
        id: "polo-highline-2024",
        type: "carro",
        subcat: "Hatch",
        brand: "Volkswagen",
        model: "Polo Highline 200 TSI",
        version: "1.0 Turbo Flex • Painel Digital Active Info",
        year: "2024/2024",
        yearNum: 2024,
        price: 109900,
        km: 14200,
        promoBadge: "Abaixo da FIPE",
        image: "images/revenda/polo-tsi.jpg",
        spec1Label: "Motor",
        spec1Val: "1.0 TSI 116cv",
        spec2Label: "Câmbio",
        spec2Val: "Automático 6v",
        spec3Label: "Combustível",
        spec3Val: "Flex",
        spec4Label: "Quilometragem",
        spec4Val: "14.200 km",
        color: "Vermelho Sunset",
        plateEnd: "Final 8",
        description: "Polo Highline em estado de zero quilômetro! Super econômico na cidade e ágil na estrada, equipado com multimídia VW Play de 10\", painel 100% digital e carregador sem fio.",
        highlights: ["Garantia de Fábrica", "IPVA 2026 Pago", "Laudo 100% Aprovado", "Único Dono"],
        options: [
            "Painel 100% Digital 10,25\"",
            "Multimídia VW Play Wireless",
            "Chave Presencial + Botão Start",
            "Carregador por Indução",
            "Sensor Dianteiro e Traseiro",
            "Câmera de Ré HD",
            "Piloto Automático",
            "Bancos em Couro Sintético"
        ]
    },
    {
        id: "compass-t270-2023",
        type: "carro",
        subcat: "SUV",
        brand: "Jeep",
        model: "Compass Longitude T270",
        version: "1.3 Turbo Flex 185cv • Pack High Tech",
        year: "2023/2023",
        yearNum: 2023,
        price: 158900,
        km: 29800,
        promoBadge: "IPVA Pago",
        image: "images/revenda/compass-t270.jpg",
        spec1Label: "Motor",
        spec1Val: "1.3 Turbo 185cv",
        spec2Label: "Câmbio",
        spec2Val: "Automático 6v",
        spec3Label: "Combustível",
        spec3Val: "Flex",
        spec4Label: "Quilometragem",
        spec4Val: "29.800 km",
        color: "Cinza Granite",
        plateEnd: "Final 6",
        description: "SUV completo para a família com excelente desempenho do motor T270 de 185 cv. Revisado em concessionária Jeep, interior impecável e pneus seminovos.",
        highlights: ["Laudo Cautelar Aprovado", "Revisado Jeep", "Manual e Chave Reserva", "Garantia 1 Ano"],
        options: [
            "Central Multimídia 10,1\" Sem Fio",
            "Freio de Estacionamento Eletrônico",
            "Auto Hold",
            "Ar Dual Zone com Saída Traseira",
            "Rodas Aro 18\" Esportivas",
            "Bancos em Couro Preto",
            "6 Airbags + Controle Estabilidade",
            "Faróis Full LED Automáticos"
        ]
    },
    {
        id: "onix-rs-2024",
        type: "carro",
        subcat: "Hatch",
        brand: "Chevrolet",
        model: "Onix RS 1.0 Turbo",
        version: "Visual Esportivo RS • Multimídia MyLink 8\"",
        year: "2024/2024",
        yearNum: 2024,
        price: 94900,
        km: 11500,
        promoBadge: "Baixa KM",
        image: "images/revenda/onix-rs.jpg",
        spec1Label: "Motor",
        spec1Val: "1.0 Turbo 116cv",
        spec2Label: "Câmbio",
        spec2Val: "Automático 6v",
        spec3Label: "Combustível",
        spec3Val: "Flex",
        spec4Label: "Quilometragem",
        spec4Val: "11.500 km",
        color: "Preto Ouro Negro",
        plateEnd: "Final 2",
        description: "Hatch com visual esportivo de fábrica: grade colmeia, spoilers laterais, rodas pretas aro 16\" e acabamento interno com costuras vermelhas. Econômico, ágil e com apenas 11.500 km.",
        highlights: ["Garantia de Fábrica", "Laudo 100% Aprovado", "IPVA 2026 Pago", "Manual e Chave Reserva"],
        options: [
            "Pacote Visual Esportivo RS",
            "6 Airbags de Série",
            "MyLink 8\" com Espelhamento",
            "Volante Base Chata c/ Costura Vermelha",
            "Rodas Liga Leve 16\" Preto Brilhante",
            "Controle de Tração e Estabilidade",
            "Assistente de Partida em Rampa",
            "Sensor de Estacionamento"
        ]
    },

    // ================= MOTOS =================
    {
        id: "yamaha-mt03-2024",
        type: "moto",
        subcat: "Naked",
        brand: "Yamaha",
        model: "MT-03 ABS 321cc",
        version: "Bicilíndrica • Suspensão Invertida • Full LED",
        year: "2024/2024",
        yearNum: 2024,
        price: 33900,
        km: 4800,
        promoBadge: "Revisada",
        image: "images/revenda/yamaha-mt03.jpg",
        spec1Label: "Cilindrada",
        spec1Val: "321 cc (42 cv)",
        spec2Label: "Câmbio",
        spec2Val: "6 marchas",
        spec3Label: "Freios",
        spec3Val: "ABS nas 2 rodas",
        spec4Label: "Quilometragem",
        spec4Val: "4.800 km",
        color: "Azul Racing",
        plateEnd: "Final 9",
        description: "A naked esportiva mais desejada da categoria! Motor bicilíndrico de 42 cv com aceleração forte, suspensão dianteira invertida, painel 100% digital com shift-light e apenas 4.800 km.",
        highlights: ["Laudo Cautelar Aprovado", "IPVA 2026 Pago", "Pneus Originais Novos", "Chave Reserva + Manual"],
        options: [
            "Freios ABS nas Duas Rodas",
            "Suspensão Dianteira Invertida",
            "Farol Projetor Full LED",
            "Painel Digital c/ Indicador de Marcha",
            "Shift-Light Configurável",
            "Slider de Motor Instalado",
            "Eliminador + Rabeta Original",
            "Garantia de Procedência"
        ]
    },
    {
        id: "honda-cb500f-2023",
        type: "moto",
        subcat: "Naked",
        brand: "Honda",
        model: "CB 500F ABS",
        version: "471cc • Disco Duplo Dianteiro • Embreagem Deslizante",
        year: "2023/2023",
        yearNum: 2023,
        price: 41900,
        km: 8200,
        promoBadge: "Abaixo da FIPE",
        image: "images/revenda/honda-cb500f.jpg",
        spec1Label: "Cilindrada",
        spec1Val: "471 cc (50,2 cv)",
        spec2Label: "Câmbio",
        spec2Val: "6 marchas",
        spec3Label: "Freios",
        spec3Val: "Disco Duplo ABS",
        spec4Label: "Quilometragem",
        spec4Val: "8.200 km",
        color: "Vermelho Victory",
        plateEnd: "Final 5",
        description: "Honda CB 500F já na versão atualizada com garfo invertido Showa dourado e duplo disco de freio na dianteira. Perfeita tanto para uso diário quanto para viagens no fim de semana.",
        highlights: ["Revisões na Honda", "Laudo Cautelar Aprovado", "IPVA 2026 Pago", "Manual e Chave Reserva"],
        options: [
            "Suspensão Showa SFF-BP Invertida",
            "Freio a Disco Duplo com ABS",
            "Embreagem Assistida e Deslizante",
            "Iluminação 100% LED",
            "Painel Blackout Digital",
            "Alerta de Frenagem de Emergência (ESS)",
            "Protetor de Radiador",
            "Pneus Michelin Seminovos"
        ]
    },
    {
        id: "honda-sahara300-2024",
        type: "moto",
        subcat: "Trail",
        brand: "Honda",
        model: "CRF 300 Rally ABS",
        version: "286cc • Suspensão Invertida • Para-brisa Rally",
        year: "2024/2024",
        yearNum: 2024,
        price: 38900,
        km: 3100,
        promoBadge: "Pronta Entrega",
        image: "images/revenda/honda-sahara300.jpg",
        spec1Label: "Cilindrada",
        spec1Val: "286 cc (27 cv)",
        spec2Label: "Câmbio",
        spec2Val: "6 marchas",
        spec3Label: "Freios",
        spec3Val: "ABS 2 Canais",
        spec4Label: "Quilometragem",
        spec4Val: "3.100 km",
        color: "Vermelho Rally",
        plateEnd: "Final 1",
        description: "Honda CRF 300 Rally impecável, pronta para asfalto ou trilha com conforto de sobra. Suspensão invertida dourada, câmbio de 6 marchas com embreagem deslizante, bolha alta e apenas 3.100 km rodados.",
        highlights: ["Garantia de Fábrica", "Único Dono", "Laudo 100% Aprovado", "IPVA 2026 Pago"],
        options: [
            "Motor 300cc Refrigeração Líquida",
            "Suspensão Invertida Showa Dourada",
            "Câmbio de 6 Marchas",
            "Embreagem Assistida e Deslizante",
            "Freios ABS de Dois Canais",
            "Bolha Alta Estilo Dakar",
            "Painel Digital Completo",
            "Iluminação Full LED"
        ]
    },
    {
        id: "yamaha-nmax160-2024",
        type: "moto",
        subcat: "Scooter",
        brand: "Yamaha",
        model: "NMAX 160 ABS Connected",
        version: "Automática CVT • Smart Key • Controle de Tração",
        year: "2024/2024",
        yearNum: 2024,
        price: 21900,
        km: 2400,
        promoBadge: "Super Econômica",
        image: "images/revenda/yamaha-nmax.jpg",
        spec1Label: "Cilindrada",
        spec1Val: "155 cc (15,4 cv)",
        spec2Label: "Câmbio",
        spec2Val: "Automático CVT",
        spec3Label: "Freios",
        spec3Val: "ABS + Tração",
        spec4Label: "Quilometragem",
        spec4Val: "2.400 km",
        color: "Cinza Fosco",
        plateEnd: "Final 7",
        description: "A scooter urbana mais completa e econômica (faz até 40 km/l). Equipada com chave presencial Smart Key, sistema Stop & Start, controle de tração e conectividade Bluetooth Yamaha.",
        highlights: ["Garantia de Fábrica", "IPVA 2026 Pago", "Único Dono", "Baixíssima KM"],
        options: [
            "Câmbio Automático CVT",
            "Chave Presencial Smart Key",
            "Controle de Tração (TCS)",
            "Sistema Stop & Start",
            "Freios a Disco com ABS nas 2 Rodas",
            "Bluetooth Y-Connect",
            "Porta-Objetos Sob o Banco (Capacete)",
            "Tomada 12V Integrada"
        ]
    }
];

/* =========================================================
   ESTADO DA APLICAÇÃO
   ========================================================= */
const revendaState = {
    type: "all",       // all | carro | moto
    subcat: "all",
    brand: "all",
    priceRange: "all",
    search: "",
    sort: "featured",
    onlySaved: false,
    saved: JSON.parse(localStorage.getItem("velox_saved_ids") || "[]"),
    finId: INVENTORY[0].id,
    finDownPct: 20,
    finTerm: 48
};

/* =========================================================
   UTILITÁRIOS
   ========================================================= */
function moneyBRL(val) {
    return new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
        maximumFractionDigits: 0
    }).format(val);
}

function formatKmNumber(km) {
    return `${new Intl.NumberFormat("pt-BR").format(km)} km`;
}

function calcInstallment(price, downPct = 20, months = 48, rate = 0.0159) {
    const down = Math.round(price * (downPct / 100));
    const financed = price - down;
    const factor = Math.pow(1 + rate, months);
    const monthly = Math.round((financed * rate * factor) / (factor - 1));
    return { down, financed, monthly };
}

function openDealerWhatsApp(msg) {
    const url = `https://wa.me/${DEALER_WHATSAPP}?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank", "noopener");
}

function notifyToast(text) {
    const stack = document.getElementById("toast-stack");
    if (!stack) return;
    const el = document.createElement("div");
    el.className = "v-toast";
    el.textContent = text;
    stack.appendChild(el);
    setTimeout(() => {
        el.style.opacity = "0";
        el.style.transition = "opacity 0.25s ease";
        setTimeout(() => el.remove(), 260);
    }, 3000);
}

/* =========================================================
   FILTRAGEM & RENDERIZAÇÃO DO CATÁLOGO
   ========================================================= */
function getVisibleVehicles() {
    let items = [...INVENTORY];

    if (revendaState.onlySaved) {
        items = items.filter(v => revendaState.saved.includes(v.id));
    }

    if (revendaState.type !== "all") {
        items = items.filter(v => v.type === revendaState.type);
    }

    if (revendaState.subcat !== "all") {
        items = items.filter(v => v.subcat === revendaState.subcat);
    }

    if (revendaState.brand !== "all") {
        items = items.filter(v => v.brand === revendaState.brand);
    }

    if (revendaState.priceRange !== "all") {
        const [min, max] = revendaState.priceRange.split("-").map(Number);
        items = items.filter(v => v.price >= min && v.price <= max);
    }

    if (revendaState.search.trim() !== "") {
        const q = revendaState.search.toLowerCase().trim();
        items = items.filter(v =>
            `${v.type} ${v.subcat} ${v.brand} ${v.model} ${v.version} ${v.color} ${v.year}`
                .toLowerCase()
                .includes(q)
        );
    }

    switch (revendaState.sort) {
        case "price-asc":
            items.sort((a, b) => a.price - b.price);
            break;
        case "price-desc":
            items.sort((a, b) => b.price - a.price);
            break;
        case "km-asc":
            items.sort((a, b) => a.km - b.km);
            break;
        case "year-desc":
            items.sort((a, b) => b.yearNum - a.yearNum);
            break;
        default:
            break;
    }

    return items;
}

function renderVehiclesGrid() {
    const grid = document.getElementById("vehicles-grid");
    const empty = document.getElementById("empty-box");
    const countLabel = document.getElementById("catalog-count-label");
    if (!grid) return;

    const list = getVisibleVehicles();

    if (countLabel) {
        const suffix = revendaState.onlySaved ? " salvos" : "";
        countLabel.innerHTML = `Exibindo <strong>${list.length}</strong> de ${INVENTORY.length} veículos${suffix}`;
    }

    if (list.length === 0) {
        grid.innerHTML = "";
        empty.classList.remove("hidden");
        return;
    }

    empty.classList.add("hidden");

    grid.innerHTML = list.map(v => {
        const isSaved = revendaState.saved.includes(v.id);
        const typeLabel = v.type === "moto" ? "MOTO" : "CARRO";
        const typeClass = v.type === "moto" ? "v-badge--moto" : "v-badge--carro";
        const est = calcInstallment(v.price, 20, 48);
        const waMsg = `Olá! Tenho interesse no ${v.brand} ${v.model} (${v.year}) por ${moneyBRL(v.price)} que vi no site da Velox Motors.`;

        return `
            <article class="v-card">
                <div class="v-card__media" onclick="openDetailModal('${v.id}')">
                    <img src="${v.image}" alt="${v.brand} ${v.model}" loading="lazy">
                    <div class="v-card__badges">
                        <span class="v-badge ${typeClass}">${typeLabel} • ${v.subcat}</span>
                        <span class="v-badge v-badge--promo">${v.promoBadge}</span>
                    </div>
                    <button type="button"
                            class="v-card__fav ${isSaved ? "saved" : ""}"
                            onclick="event.stopPropagation(); toggleSavedVehicle('${v.id}')"
                            aria-label="Salvar ${v.model}"
                            title="${isSaved ? "Remover dos salvos" : "Salvar veículo"}">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="${isSaved ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2.1">
                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                        </svg>
                    </button>
                </div>

                <div class="v-card__body">
                    <div class="v-card__top-meta">
                        <span class="v-card__brand">${v.brand}</span>
                        <span class="v-card__year">${v.year}</span>
                    </div>

                    <h3 class="v-card__title" onclick="openDetailModal('${v.id}')">${v.model}</h3>
                    <p class="v-card__subtitle">${v.version}</p>

                    <div class="v-card__specs">
                        <div class="v-spec">
                            <small>${v.spec1Label}</small>
                            <strong>${v.spec1Val}</strong>
                        </div>
                        <div class="v-spec">
                            <small>${v.spec2Label}</small>
                            <strong>${v.spec2Val}</strong>
                        </div>
                        <div class="v-spec">
                            <small>${v.spec3Label}</small>
                            <strong>${v.spec3Val}</strong>
                        </div>
                        <div class="v-spec">
                            <small>${v.spec4Label}</small>
                            <strong>${v.spec4Val}</strong>
                        </div>
                    </div>

                    <div class="v-card__price-area">
                        <span class="v-card__price">${moneyBRL(v.price)}</span>
                        <span class="v-card__installment">Entrada 20% + 48x de ${moneyBRL(est.monthly)}</span>
                    </div>

                    <div class="v-card__btns">
                        <button type="button" class="btn-sport btn-sport--dark" onclick="openDetailModal('${v.id}')">
                            Ver Detalhes
                        </button>
                        <button type="button" class="btn-sport btn-sport--whatsapp" onclick="openDealerWhatsApp('${waMsg.replace(/'/g, "\\'")}')">
                            WhatsApp
                        </button>
                    </div>
                </div>
            </article>
        `;
    }).join("");
}

function syncRevendaUI() {
    // Segment pills (Todos / Carros / Motos)
    document.querySelectorAll(".seg-pill").forEach(btn => {
        const active = btn.dataset.type === revendaState.type;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-selected", active ? "true" : "false");
    });

    // Subcategory pills
    document.querySelectorAll(".sub-pill").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.subcat === revendaState.subcat);
    });

    // Hero switch
    document.querySelectorAll(".finder-switch__btn").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.finderType === revendaState.type);
    });

    // Selects & search
    const brandSel = document.getElementById("catalog-filter-brand");
    if (brandSel) brandSel.value = revendaState.brand;

    const priceSel = document.getElementById("catalog-filter-price");
    if (priceSel) priceSel.value = revendaState.priceRange;

    const sortSel = document.getElementById("catalog-filter-sort");
    if (sortSel) sortSel.value = revendaState.sort;

    const searchEl = document.getElementById("catalog-filter-search");
    if (searchEl && searchEl.value !== revendaState.search) {
        searchEl.value = revendaState.search;
    }

    // Header saved count
    const favBtn = document.getElementById("header-fav-btn");
    const favCount = document.getElementById("header-fav-count");
    if (favBtn) favBtn.classList.toggle("active", revendaState.onlySaved);
    if (favCount) favCount.textContent = revendaState.saved.length;
}

function clearFilters() {
    revendaState.type = "all";
    revendaState.subcat = "all";
    revendaState.brand = "all";
    revendaState.priceRange = "all";
    revendaState.search = "";
    revendaState.sort = "featured";
    revendaState.onlySaved = false;
    syncRevendaUI();
    renderVehiclesGrid();
}

function toggleSavedVehicle(id) {
    const idx = revendaState.saved.indexOf(id);
    const v = INVENTORY.find(item => item.id === id);
    if (idx === -1) {
        revendaState.saved.push(id);
        notifyToast(`${v.brand} ${v.model} salvo nos favoritos!`);
    } else {
        revendaState.saved.splice(idx, 1);
        notifyToast(`${v.brand} ${v.model} removido dos favoritos.`);
    }
    localStorage.setItem("velox_saved_ids", JSON.stringify(revendaState.saved));
    syncRevendaUI();
    renderVehiclesGrid();
}

/* =========================================================
   MODAL DE DETALHES
   ========================================================= */
function openDetailModal(id) {
    const v = INVENTORY.find(item => item.id === id);
    if (!v) return;

    const body = document.getElementById("detail-modal-body");
    const typeLabel = v.type === "moto" ? "MOTO" : "CARRO";
    const waMsg = `Olá! Vi o ${v.brand} ${v.model} (${v.year} - ${moneyBRL(v.price)}) no site da Velox Motors e gostaria de agendar visita ou simular entrada.`;

    body.innerHTML = `
        <div class="modal-grid">
            <div class="modal-img">
                <img src="${v.image}" alt="${v.brand} ${v.model}">
            </div>

            <div>
                <span class="v-card__brand">${typeLabel} • ${v.brand} • ${v.year}</span>
                <h2 class="modal-title" id="detail-modal-title">${v.model}</h2>
                <p style="font-size:0.86rem; color: var(--ink-400);">${v.version}</p>
                <div class="modal-price">${moneyBRL(v.price)}</div>

                <div class="modal-badges-list">
                    ${v.highlights.map(h => `<span class="modal-check-pill">✓ ${h}</span>`).join("")}
                </div>

                <p class="modal-desc">${v.description}</p>

                <div class="modal-cta-col">
                    <button type="button" class="btn-sport btn-sport--whatsapp btn-sport--full" onclick="openDealerWhatsApp('${waMsg.replace(/'/g, "\\'")}')">
                        Negociar no WhatsApp
                    </button>
                    <button type="button" class="btn-sport btn-sport--dark btn-sport--full" onclick="jumpToFinance('${v.id}')">
                        Simular Financiamento deste Veículo
                    </button>
                </div>
            </div>
        </div>

        <span class="modal-sec-label">Ficha Técnica Resumida</span>
        <div class="modal-specs">
            <div class="m-spec-box"><small>${v.spec1Label}</small><strong>${v.spec1Val}</strong></div>
            <div class="m-spec-box"><small>${v.spec2Label}</small><strong>${v.spec2Val}</strong></div>
            <div class="m-spec-box"><small>${v.spec3Label}</small><strong>${v.spec3Val}</strong></div>
            <div class="m-spec-box"><small>${v.spec4Label}</small><strong>${v.spec4Val}</strong></div>
            <div class="m-spec-box"><small>Categoria</small><strong>${v.subcat}</strong></div>
            <div class="m-spec-box"><small>Cor</small><strong>${v.color}</strong></div>
            <div class="m-spec-box"><small>Ano / Modelo</small><strong>${v.year}</strong></div>
            <div class="m-spec-box"><small>Placa</small><strong>${v.plateEnd}</strong></div>
        </div>

        <span class="modal-sec-label">Itens de Série & Opcionais</span>
        <div class="modal-options">
            ${v.options.map(opt => `<span class="m-opt-chip">✓ ${opt}</span>`).join("")}
        </div>
    `;

    document.getElementById("detail-modal").classList.remove("hidden");
    document.body.classList.add("no-scroll");
}

function closeDetailModal() {
    document.getElementById("detail-modal")?.classList.add("hidden");
    document.body.classList.remove("no-scroll");
}

function jumpToFinance(id) {
    closeDetailModal();
    revendaState.finId = id;
    const finSelect = document.getElementById("fin-vehicle");
    if (finSelect) finSelect.value = id;
    updateFinanceSimulator();
    document.getElementById("simulador")?.scrollIntoView({ behavior: "smooth" });
}

/* =========================================================
   SIMULADOR DE FINANCIAMENTO
   ========================================================= */
function populateSelectMenus() {
    const finSelect = document.getElementById("fin-vehicle");
    const contactSelect = document.getElementById("c-interest");

    if (finSelect) {
        finSelect.innerHTML = INVENTORY.map(v => {
            const prefix = v.type === "moto" ? "[MOTO]" : "[CARRO]";
            return `<option value="${v.id}">${prefix} ${v.brand} ${v.model} (${v.year}) — ${moneyBRL(v.price)}</option>`;
        }).join("");
        finSelect.value = revendaState.finId;
    }

    if (contactSelect) {
        INVENTORY.forEach(v => {
            const opt = document.createElement("option");
            const prefix = v.type === "moto" ? "Moto" : "Carro";
            opt.value = `${prefix}: ${v.brand} ${v.model} (${v.year})`;
            opt.textContent = `${prefix}: ${v.brand} ${v.model} — ${moneyBRL(v.price)}`;
            contactSelect.appendChild(opt);
        });
    }
}

function updateFinanceSimulator() {
    const v = INVENTORY.find(item => item.id === revendaState.finId) || INVENTORY[0];
    const { down, financed, monthly } = calcInstallment(v.price, revendaState.finDownPct, revendaState.finTerm);

    document.getElementById("fin-type-tag").textContent = v.type === "moto" ? "MOTO" : "CARRO";
    document.getElementById("fin-car-title").textContent = `${v.brand} ${v.model}`;
    document.getElementById("fin-down-display").textContent = `${revendaState.finDownPct}% • ${moneyBRL(down)}`;
    document.getElementById("fin-monthly-val").textContent = moneyBRL(monthly);
    document.getElementById("fin-monthly-note").textContent = `em ${revendaState.finTerm}x fixas • taxa ref. 1,59% a.m.`;
    document.getElementById("fin-sum-price").textContent = moneyBRL(v.price);
    document.getElementById("fin-sum-down").textContent = moneyBRL(down);
    document.getElementById("fin-sum-financed").textContent = moneyBRL(financed);
}

/* =========================================================
   BOOT & EVENTOS
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
    populateSelectMenus();
    syncRevendaUI();
    renderVehiclesGrid();
    updateFinanceSimulator();

    // Contadores nos botões de tipo
    document.querySelector('[data-type-count="all"]').textContent = INVENTORY.length;
    document.querySelector('[data-type-count="carro"]').textContent = INVENTORY.filter(v => v.type === "carro").length;
    document.querySelector('[data-type-count="moto"]').textContent = INVENTORY.filter(v => v.type === "moto").length;

    // Header shadow on scroll
    const header = document.getElementById("site-header");
    window.addEventListener("scroll", () => {
        header?.classList.toggle("is-scrolled", window.scrollY > 25);
    });

    // Menu mobile
    const nav = document.getElementById("main-nav");
    document.getElementById("mobile-menu-btn")?.addEventListener("click", () => nav?.classList.add("open"));
    document.getElementById("nav-close-btn")?.addEventListener("click", () => nav?.classList.remove("open"));
    document.querySelectorAll(".nav-item").forEach(link => {
        link.addEventListener("click", () => nav?.classList.remove("open"));
    });

    // Links de atalho Carros / Motos no menu, hero e footer
    document.querySelectorAll("[data-jump-type]").forEach(el => {
        el.addEventListener("click", () => {
            revendaState.type = el.dataset.jumpType;
            revendaState.subcat = "all";
            revendaState.onlySaved = false;
            syncRevendaUI();
            renderVehiclesGrid();
        });
    });

    document.getElementById("hero-btn-carros")?.addEventListener("click", () => {
        revendaState.type = "carro";
        revendaState.subcat = "all";
        revendaState.onlySaved = false;
        syncRevendaUI();
        renderVehiclesGrid();
    });

    document.getElementById("hero-btn-motos")?.addEventListener("click", () => {
        revendaState.type = "moto";
        revendaState.subcat = "all";
        revendaState.onlySaved = false;
        syncRevendaUI();
        renderVehiclesGrid();
    });

    // Switch Carros/Motos no buscador do Hero
    document.querySelectorAll(".finder-switch__btn").forEach(btn => {
        btn.addEventListener("click", () => {
            revendaState.type = btn.dataset.finderType;
            revendaState.subcat = "all";
            syncRevendaUI();
        });
    });

    // Form de busca rápida no Hero
    document.getElementById("hero-finder-form")?.addEventListener("submit", e => {
        e.preventDefault();
        revendaState.search = document.getElementById("hero-search-text").value;
        revendaState.priceRange = document.getElementById("hero-price-range").value;
        revendaState.onlySaved = false;
        syncRevendaUI();
        renderVehiclesGrid();
        document.getElementById("estoque")?.scrollIntoView({ behavior: "smooth" });
    });

    // Pills de segmento (Todos / Carros / Motos)
    document.querySelectorAll(".seg-pill").forEach(btn => {
        btn.addEventListener("click", () => {
            revendaState.type = btn.dataset.type;
            revendaState.subcat = "all";
            revendaState.onlySaved = false;
            syncRevendaUI();
            renderVehiclesGrid();
        });
    });

    // Pills de subcategoria (Hatch, Sedã, SUV, Naked, Trail, Scooter)
    document.querySelectorAll(".sub-pill").forEach(btn => {
        btn.addEventListener("click", () => {
            revendaState.subcat = btn.dataset.subcat;
            if (["Hatch", "Sedã", "SUV"].includes(revendaState.subcat)) {
                revendaState.type = "carro";
            } else if (["Naked", "Trail", "Scooter"].includes(revendaState.subcat)) {
                revendaState.type = "moto";
            }
            revendaState.onlySaved = false;
            syncRevendaUI();
            renderVehiclesGrid();
        });
    });

    // Filtros da barra
    document.getElementById("catalog-filter-search")?.addEventListener("input", e => {
        revendaState.search = e.target.value;
        renderVehiclesGrid();
    });

    document.getElementById("catalog-filter-brand")?.addEventListener("change", e => {
        revendaState.brand = e.target.value;
        renderVehiclesGrid();
    });

    document.getElementById("catalog-filter-price")?.addEventListener("change", e => {
        revendaState.priceRange = e.target.value;
        renderVehiclesGrid();
    });

    document.getElementById("catalog-filter-sort")?.addEventListener("change", e => {
        revendaState.sort = e.target.value;
        renderVehiclesGrid();
    });

    document.getElementById("clear-all-filters")?.addEventListener("click", clearFilters);
    document.getElementById("empty-clear-btn")?.addEventListener("click", clearFilters);

    // Favoritos no Header
    document.getElementById("header-fav-btn")?.addEventListener("click", () => {
        if (revendaState.saved.length === 0 && !revendaState.onlySaved) {
            notifyToast("Clique no coração em qualquer carro ou moto para salvar nos favoritos.");
            return;
        }
        revendaState.onlySaved = !revendaState.onlySaved;
        syncRevendaUI();
        renderVehiclesGrid();
        document.getElementById("estoque")?.scrollIntoView({ behavior: "smooth" });
    });

    // Modal
    document.getElementById("detail-modal-close")?.addEventListener("click", closeDetailModal);
    document.getElementById("detail-modal")?.addEventListener("click", e => {
        if (e.target.id === "detail-modal") closeDetailModal();
    });
    document.addEventListener("keydown", e => {
        if (e.key === "Escape") closeDetailModal();
    });

    // Simulador
    document.getElementById("fin-vehicle")?.addEventListener("change", e => {
        revendaState.finId = e.target.value;
        updateFinanceSimulator();
    });

    document.getElementById("fin-down-range")?.addEventListener("input", e => {
        revendaState.finDownPct = Number(e.target.value);
        updateFinanceSimulator();
    });

    document.querySelectorAll(".term-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".term-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            revendaState.finTerm = Number(btn.dataset.term);
            updateFinanceSimulator();
        });
    });

    document.getElementById("fin-send-wa")?.addEventListener("click", () => {
        const v = INVENTORY.find(item => item.id === revendaState.finId) || INVENTORY[0];
        const { down, financed, monthly } = calcInstallment(v.price, revendaState.finDownPct, revendaState.finTerm);
        const msg =
            `Olá! Fiz uma simulação no site da Velox Motors:\n` +
            `• Veículo: ${v.brand} ${v.model} (${v.year})\n` +
            `• Preço: ${moneyBRL(v.price)}\n` +
            `• Entrada (${revendaState.finDownPct}%): ${moneyBRL(down)}\n` +
            `• Financiado: ${moneyBRL(financed)} em ${revendaState.finTerm}x (est. ${moneyBRL(monthly)}/mês)\n` +
            `Quero consultar aprovação!`;
        openDealerWhatsApp(msg);
    });

    // Form Avaliação na Troca
    document.getElementById("tradein-form")?.addEventListener("submit", e => {
        e.preventDefault();
        const type = document.getElementById("trade-type").value;
        const year = document.getElementById("trade-year").value.trim();
        const model = document.getElementById("trade-model").value.trim();
        const km = document.getElementById("trade-km").value.trim() || "Não informado";
        const phone = document.getElementById("trade-phone").value.trim();

        if (!year || !model || !phone) {
            notifyToast("Preencha ano, modelo e WhatsApp para receber a avaliação.");
            return;
        }

        const msg =
            `Olá! Quero avaliar meu veículo para troca/venda na Velox Motors:\n` +
            `• Tipo: ${type}\n` +
            `• Modelo: ${model}\n` +
            `• Ano: ${year}\n` +
            `• KM: ${km}\n` +
            `• Meu WhatsApp: ${phone}`;

        notifyToast("Enviando dados para pré-avaliação no WhatsApp...");
        e.target.reset();
        setTimeout(() => openDealerWhatsApp(msg), 500);
    });

    // Form Contato
    document.getElementById("dealer-contact-form")?.addEventListener("submit", e => {
        e.preventDefault();
        const name = document.getElementById("c-name").value.trim();
        const phone = document.getElementById("c-phone").value.trim();
        const interest = document.getElementById("c-interest").value;
        const msgText = document.getElementById("c-msg").value.trim();

        if (!name || !phone) {
            notifyToast("Informe seu nome e WhatsApp para continuar.");
            return;
        }

        const msg =
            `Olá! Sou ${name} (${phone}).\n` +
            `Interesse: ${interest}.\n` +
            (msgText ? `Mensagem: ${msgText}` : "Gostaria de agendar uma visita na loja.");

        notifyToast("Redirecionando para atendimento no WhatsApp...");
        e.target.reset();
        setTimeout(() => openDealerWhatsApp(msg), 500);
    });

    // Copiar contatos ao clicar
    document.querySelectorAll(".copy-tile").forEach(tile => {
        tile.addEventListener("click", () => {
            const txt = tile.dataset.copy;
            if (txt && navigator.clipboard) {
                navigator.clipboard.writeText(txt).then(() => notifyToast(`Copiado: ${txt}`));
            }
        });
    });
});
