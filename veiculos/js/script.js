/* =========================================================
   APEX MOTORS — PERFORMANCE GARAGE
   Interactive Catalog, Filters, Modals, Comparator & Simulator
   ========================================================= */

const WHATSAPP_NUMBER = "5511998887700";

const VEHICLES = [
    {
        id: "porsche-911-gts",
        brand: "Porsche",
        model: "911 Carrera GTS",
        version: "3.0 Biturbo Boxer • Pacote Sport Chrono",
        year: "2024/2024",
        price: 1290000,
        categories: ["Superesportivos", "Coupés"],
        badge: "EXCLUSIVO",
        badgeStyle: "red",
        image: "images/porsche-911-gts.jpg",
        power: 480,
        torque: "58,1 kgfm",
        zeroToHundred: 3.3,
        topSpeed: "311 km/h",
        km: 3800,
        engine: "3.0 6 cil. Boxer Biturbo",
        transmission: "PDK 8 marchas",
        drivetrain: "Tração Traseira",
        fuel: "Gasolina",
        color: "Vermelho Carmim",
        plateEnd: "Final 9",
        description: "Unidade impecável com rodas Center-Lock em preto acetinado, suspensão PASM Sport rebaixada em 10mm, escapamento esportivo de fábrica e interior GTS em Race-Tex com costuras em vermelho carmim.",
        features: [
            "Pacote Sport Chrono",
            "Rodas Center-Lock 20/21\"",
            "Faróis Matrix LED PDLS+",
            "Sistema de Som Bose®",
            "Lift System (Eixo Dianteiro)",
            "Escape Esportivo com Ponteira Preta",
            "Cintos e Costuras Vermelho Carmim",
            "PPF Full Frontal Aplicado"
        ]
    },
    {
        id: "bmw-m4-competition",
        brand: "BMW",
        model: "M4 Competition Coupé",
        version: "3.0 TwinPower Turbo • Pacote M Carbon",
        year: "2024/2024",
        price: 849900,
        categories: ["Coupés"],
        badge: "NOVIDADE",
        badgeStyle: "red",
        image: "images/bmw-m4-competition.jpg",
        power: 510,
        torque: "66,3 kgfm",
        zeroToHundred: 3.9,
        topSpeed: "290 km/h",
        km: 5400,
        engine: "3.0 6 cil. em linha Biturbo",
        transmission: "M Steptronic 8v",
        drivetrain: "Tração Traseira",
        fuel: "Gasolina",
        color: "Verde Isle of Man",
        plateEnd: "Final 4",
        description: "Configuração rara na icônica cor Verde Isle of Man com teto em fibra de carbono, bancos concha M Carbon e faróis Laserlight com assinatura DRL amarela estilo CSL.",
        features: [
            "Bancos Concha M Carbon",
            "Teto em Fibra de Carbono",
            "BMW Laserlight Motorsport",
            "M Drive Professional + Drift Analyzer",
            "Som Harman Kardon Surround",
            "Head-Up Display M",
            "Rodas Forjadas 19/20\" Preto Fosco",
            "Revisões em Concessionária"
        ]
    },
    {
        id: "audi-rsq8",
        brand: "Audi",
        model: "RS Q8 Performance",
        version: "4.0 V8 TFSI Quattro • Freios Cerâmica",
        year: "2025/2025",
        price: 1180000,
        categories: ["SUVs Esportivos"],
        badge: "BLINDADO III-A",
        badgeStyle: "gold",
        image: "images/audi-rsq8.jpg",
        power: 640,
        torque: "86,7 kgfm",
        zeroToHundred: 3.6,
        topSpeed: "305 km/h",
        km: 1900,
        engine: "4.0 V8 Biturbo MHEV",
        transmission: "Tiptronic 8 marchas",
        drivetrain: "Quattro Integral",
        fuel: "Gasolina / Híbrido Leve",
        color: "Cinza Nardo",
        plateEnd: "Final 2",
        description: "O SUV esportivo mais rápido da categoria, blindado nível III-A com vidros ultraleves, freios carbono-cerâmica com pinças vermelhas, eixo traseiro esterçante e som Bang & Olufsen 3D.",
        features: [
            "Blindagem Nível III-A Certificada",
            "Freios Carbono-Cerâmica RS",
            "Rodas Forjadas Aro 23\"",
            "Suspensão Pneumática RS Sport",
            "Eixo Traseiro Esterçante",
            "Bang & Olufsen 3D Advanced",
            "Pacote Exterior Black Piano",
            "Teto Solar Panorâmico"
        ]
    },
    {
        id: "mercedes-amg-c63",
        brand: "Mercedes-AMG",
        model: "C63 S E Performance",
        version: "2.0 Turbo + Elétrico F1 Tech • 4MATIC+",
        year: "2024/2024",
        price: 895000,
        categories: ["Sedãs Performance"],
        badge: "680 CV HYBRID",
        badgeStyle: "red",
        image: "images/mercedes-amg-c63.jpg",
        power: 680,
        torque: "104,0 kgfm",
        zeroToHundred: 3.4,
        topSpeed: "280 km/h",
        km: 4100,
        engine: "2.0 Turbo + Motor Elétrico F1",
        transmission: "AMG Speedshift 9v",
        drivetrain: "4MATIC+ Integral",
        fuel: "Híbrido Plug-in",
        color: "Cinza Grafite Magno",
        plateEnd: "Final 7",
        description: "Tecnologia derivada diretamente da Fórmula 1 com 680 cv combinados e 104 kgfm de torque instantâneo. Pintura manufaktur fosca de fábrica, pacote aerodinâmico AMG e Drift Mode.",
        features: [
            "Pintura Grafite Magno Fosco",
            "AMG Track Pace Integrado",
            "Pacote Aerodinâmico AMG Carbon",
            "Tração 4MATIC+ com Drift Mode",
            "Som Burmester® 3D Surround",
            "Bancos AMG Performance",
            "Volante AMG com Seletores Digitais",
            "Eixo Traseiro Direcional"
        ]
    },
    {
        id: "ferrari-portofino-m",
        brand: "Ferrari",
        model: "Portofino M",
        version: "3.9 V8 Biturbo • Capota Rígida Retrátil",
        year: "2023/2023",
        price: 2690000,
        categories: ["Superesportivos", "Conversíveis"],
        badge: "PRONTO ENTREGA",
        badgeStyle: "gold",
        image: "images/ferrari-portofino.jpg",
        power: 620,
        torque: "77,5 kgfm",
        zeroToHundred: 3.45,
        topSpeed: "320 km/h",
        km: 2750,
        engine: "3.9 V8 Biturbo Ferrari",
        transmission: "F1 DCT 8 marchas",
        drivetrain: "Tração Traseira",
        fuel: "Gasolina",
        color: "Rosso Corsa",
        plateEnd: "Final 1",
        description: "A expressão máxima do Gran Turismo italiano. Equipada com Manettino de 5 posições (incluindo modo Race), capota rígida retrátil em 14 segundos, escudos Scuderia nos para-lamas e pinças Giallo Modena.",
        features: [
            "Escudos Scuderia Ferrari",
            "Manettino 5 Modos (Race)",
            "Pinças de Freio Giallo Modena",
            "Display Digital do Passageiro",
            "Volante em Fibra de Carbono c/ LEDs",
            "Freios Carbono-Cerâmica",
            "Câmera 360° + Lift System",
            "Programa Manutenção 7 Anos Ferrari"
        ]
    },
    {
        id: "mustang-dark-horse",
        brand: "Ford",
        model: "Mustang Dark Horse",
        version: "5.0 V8 Coyote Aspirado • Track Package",
        year: "2024/2024",
        price: 649000,
        categories: ["Coupés"],
        badge: "V8 ASPIRADO",
        badgeStyle: "red",
        image: "images/mustang-dark-horse.jpg",
        power: 507,
        torque: "57,8 kgfm",
        zeroToHundred: 3.7,
        topSpeed: "267 km/h",
        km: 2100,
        engine: "5.0 V8 Coyote Aspirado",
        transmission: "Automático 10 marchas",
        drivetrain: "Tração Traseira",
        fuel: "Gasolina",
        color: "Azul Ember Metálico",
        plateEnd: "Final 5",
        description: "O Mustang de pista mais focado da nova geração. Motor V8 aspirado de 507 cv com ronco visceral, suspensão adaptativa MagneRide®, freios Brembo de 6 pistões e freio de mão eletrônico Drift Brake.",
        features: [
            "Suspensão Adaptativa MagneRide®",
            "Freios Brembo® 6 Pistões",
            "Drift Brake Eletrônico",
            "Diferencial Torsen® Blocante",
            "Escape Ativo com 4 Modos",
            "Bancos Recaro® Esportivos",
            "Aerofólio Track em Preto Fosco",
            "Painel Digital Cockpit Duplo"
        ]
    }
];

/* =========================================================
   STATE MANAGEMENT
   ========================================================= */
const state = {
    category: "all",
    brand: "all",
    search: "",
    sort: "featured",
    onlyFavorites: false,
    favorites: JSON.parse(localStorage.getItem("apex_favorites") || "[]"),
    compare: [],
    simVehicleId: VEHICLES[0].id,
    simDownPct: 30,
    simMonths: 36
};

/* =========================================================
   HELPERS
   ========================================================= */
function formatBRL(value) {
    return new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
        maximumFractionDigits: 0
    }).format(value);
}

function formatKM(km) {
    return `${new Intl.NumberFormat("pt-BR").format(km)} km`;
}

function calcMonthlyPayment(price, downPct = 30, months = 36, monthlyRate = 0.0139) {
    const downValue = price * (downPct / 100);
    const financed = price - downValue;
    const factor = Math.pow(1 + monthlyRate, months);
    const installment = (financed * monthlyRate * factor) / (factor - 1);
    return {
        downValue,
        financed,
        installment: Math.round(installment)
    };
}

function openWhatsApp(message) {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener");
}

function showToast(message) {
    const container = document.getElementById("toast-container");
    if (!container) return;
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transform = "translateX(24px)";
        toast.style.transition = "all 0.25s ease";
        setTimeout(() => toast.remove(), 260);
    }, 3000);
}

/* =========================================================
   CATALOG FILTERING & RENDERING
   ========================================================= */
function getFilteredVehicles() {
    let list = [...VEHICLES];

    if (state.onlyFavorites) {
        list = list.filter(v => state.favorites.includes(v.id));
    }

    if (state.category !== "all") {
        list = list.filter(v => v.categories.includes(state.category));
    }

    if (state.brand !== "all") {
        list = list.filter(v => v.brand === state.brand);
    }

    if (state.search.trim() !== "") {
        const q = state.search.toLowerCase().trim();
        list = list.filter(v =>
            `${v.brand} ${v.model} ${v.version} ${v.color} ${v.engine} ${v.year} ${v.categories.join(" ")}`
                .toLowerCase()
                .includes(q)
        );
    }

    switch (state.sort) {
        case "price-asc":
            list.sort((a, b) => a.price - b.price);
            break;
        case "price-desc":
            list.sort((a, b) => b.price - a.price);
            break;
        case "power-desc":
            list.sort((a, b) => b.power - a.power);
            break;
        case "km-asc":
            list.sort((a, b) => a.km - b.km);
            break;
        case "accel-asc":
            list.sort((a, b) => a.zeroToHundred - b.zeroToHundred);
            break;
        default:
            break;
    }

    return list;
}

function renderCatalog() {
    const grid = document.getElementById("catalog-grid");
    const emptyState = document.getElementById("catalog-empty");
    const counter = document.getElementById("results-counter");
    if (!grid) return;

    const vehicles = getFilteredVehicles();

    if (counter) {
        const label = vehicles.length === 1 ? "veículo" : "veículos";
        const favTag = state.onlyFavorites ? " (Favoritos)" : "";
        counter.innerHTML = `Exibindo <strong>${vehicles.length}</strong> de ${VEHICLES.length} ${label}${favTag}`;
    }

    if (vehicles.length === 0) {
        grid.innerHTML = "";
        emptyState.classList.remove("hidden");
        return;
    }

    emptyState.classList.add("hidden");

    grid.innerHTML = vehicles.map(car => {
        const isFav = state.favorites.includes(car.id);
        const isCompared = state.compare.includes(car.id);
        const est = calcMonthlyPayment(car.price, 30, 48);
        const badgeClass = car.badgeStyle === "gold" ? "car-badge--gold" : "car-badge--red";
        const waMsg = `Olá! Tenho interesse no ${car.brand} ${car.model} (${car.year}) anunciado por ${formatBRL(car.price)} na Apex Motors.`;

        return `
            <article class="vehicle-card" data-id="${car.id}">
                <div class="vehicle-card__media" onclick="openVehicleModal('${car.id}')">
                    <img src="${car.image}" alt="${car.brand} ${car.model}" loading="lazy">
                    <div class="vehicle-card__badges">
                        <span class="car-badge ${badgeClass}">${car.badge}</span>
                        <span class="car-badge">${car.categories[0]}</span>
                    </div>
                    <div class="vehicle-card__tools" onclick="event.stopPropagation()">
                        <button class="card-tool-btn ${isFav ? "active-fav" : ""}"
                                onclick="toggleFavorite('${car.id}')"
                                title="${isFav ? "Remover dos favoritos" : "Salvar nos favoritos"}"
                                aria-label="Favoritar ${car.brand} ${car.model}">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="${isFav ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2">
                                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                            </svg>
                        </button>
                        <button class="card-tool-btn ${isCompared ? "active-compare" : ""}"
                                onclick="toggleCompare('${car.id}')"
                                title="${isCompared ? "Remover da comparação" : "Comparar veículo"}"
                                aria-label="Comparar ${car.brand} ${car.model}">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <line x1="18" y1="20" x2="18" y2="10"></line>
                                <line x1="12" y1="20" x2="12" y2="4"></line>
                                <line x1="6" y1="20" x2="6" y2="14"></line>
                            </svg>
                        </button>
                    </div>
                    <div class="vehicle-card__power-pill">
                        <span>⚡</span> ${car.power} CV • 0–100 EM ${car.zeroToHundred}s
                    </div>
                </div>

                <div class="vehicle-card__body">
                    <div class="vehicle-card__meta-top">
                        <span class="vehicle-card__brand">${car.brand}</span>
                        <span class="vehicle-card__year">${car.year}</span>
                    </div>

                    <h3 class="vehicle-card__title" onclick="openVehicleModal('${car.id}')">${car.model}</h3>
                    <p class="vehicle-card__version">${car.version}</p>

                    <div class="vehicle-specs">
                        <div class="spec-pill">
                            <small>Potência</small>
                            <strong>${car.power} CV</strong>
                        </div>
                        <div class="spec-pill">
                            <small>0–100 km/h</small>
                            <strong>${car.zeroToHundred} seg</strong>
                        </div>
                        <div class="spec-pill">
                            <small>Quilometragem</small>
                            <strong>${formatKM(car.km)}</strong>
                        </div>
                        <div class="spec-pill">
                            <small>Câmbio</small>
                            <strong>${car.transmission}</strong>
                        </div>
                    </div>

                    <div class="vehicle-card__price-row">
                        <span class="vehicle-card__price">${formatBRL(car.price)}</span>
                        <span class="vehicle-card__installment">ou 48x de ${formatBRL(est.installment)}</span>
                    </div>

                    <div class="vehicle-card__actions">
                        <button type="button" class="btn btn--outline" onclick="openVehicleModal('${car.id}')">
                            Ficha Técnica
                        </button>
                        <button type="button" class="btn btn--racing" onclick="openWhatsApp('${waMsg.replace(/'/g, "\\'")}')">
                            Negociar
                        </button>
                    </div>
                </div>
            </article>
        `;
    }).join("");
}

function updateCategoryCounts() {
    document.querySelectorAll(".tab-count").forEach(span => {
        const cat = span.dataset.count;
        if (cat === "all") {
            span.textContent = VEHICLES.length;
        } else {
            span.textContent = VEHICLES.filter(v => v.categories.includes(cat)).length;
        }
    });
}

function syncFilterUI() {
    document.querySelectorAll(".cat-tab").forEach(btn => {
        const active = btn.dataset.category === state.category;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-selected", active ? "true" : "false");
    });

    document.querySelectorAll(".brand-chip").forEach(chip => {
        chip.classList.toggle("active", chip.dataset.brand === state.brand);
    });

    const brandSelect = document.getElementById("catalog-brand");
    if (brandSelect) brandSelect.value = state.brand;

    const searchInput = document.getElementById("catalog-search");
    if (searchInput && searchInput.value !== state.search) {
        searchInput.value = state.search;
    }

    const sortSelect = document.getElementById("catalog-sort");
    if (sortSelect) sortSelect.value = state.sort;

    const favBtn = document.getElementById("btn-favorites-filter");
    if (favBtn) favBtn.classList.toggle("active", state.onlyFavorites);

    const favCount = document.getElementById("fav-count");
    if (favCount) favCount.textContent = state.favorites.length;
}

function resetAllFilters() {
    state.category = "all";
    state.brand = "all";
    state.search = "";
    state.sort = "featured";
    state.onlyFavorites = false;
    syncFilterUI();
    renderCatalog();
}

/* =========================================================
   FAVORITES & COMPARE
   ========================================================= */
function toggleFavorite(id) {
    const idx = state.favorites.indexOf(id);
    const car = VEHICLES.find(v => v.id === id);

    if (idx === -1) {
        state.favorites.push(id);
        showToast(`${car.brand} ${car.model} salvo nos favoritos!`);
    } else {
        state.favorites.splice(idx, 1);
        showToast(`${car.brand} ${car.model} removido dos favoritos.`);
    }

    localStorage.setItem("apex_favorites", JSON.stringify(state.favorites));
    syncFilterUI();
    renderCatalog();
}

function toggleCompare(id) {
    const idx = state.compare.indexOf(id);
    const car = VEHICLES.find(v => v.id === id);

    if (idx === -1) {
        if (state.compare.length >= 3) {
            showToast("Você pode comparar até 3 veículos simultaneamente.");
            return;
        }
        state.compare.push(id);
        showToast(`${car.brand} ${car.model} adicionado ao comparador.`);
    } else {
        state.compare.splice(idx, 1);
    }

    renderCompareBar();
    renderCatalog();
}

function renderCompareBar() {
    const bar = document.getElementById("compare-bar");
    const countEl = document.getElementById("compare-count");
    const chipsEl = document.getElementById("compare-chips");
    const openBtn = document.getElementById("compare-open-btn");

    if (!bar) return;

    if (state.compare.length === 0) {
        bar.classList.add("hidden");
        return;
    }

    bar.classList.remove("hidden");
    countEl.textContent = state.compare.length;
    openBtn.disabled = state.compare.length < 2;

    chipsEl.innerHTML = state.compare.map(id => {
        const car = VEHICLES.find(v => v.id === id);
        return `
            <span class="compare-chip">
                ${car.brand} ${car.model}
                <button type="button" onclick="toggleCompare('${car.id}')" aria-label="Remover ${car.model}">&times;</button>
            </span>
        `;
    }).join("");
}

function openCompareModal() {
    if (state.compare.length < 2) {
        showToast("Selecione pelo menos 2 veículos para comparar.");
        return;
    }

    const cars = state.compare.map(id => VEHICLES.find(v => v.id === id));
    const maxPower = Math.max(...cars.map(c => c.power));
    const minAccel = Math.min(...cars.map(c => c.zeroToHundred));
    const minKm = Math.min(...cars.map(c => c.km));
    const minPrice = Math.min(...cars.map(c => c.price));

    const content = document.getElementById("compare-modal-content");
    content.innerHTML = `
        <h2 class="compare-title" id="compare-modal-title">Comparativo de <span style="color: var(--racing-red-bright);">Performance</span></h2>
        <div class="compare-table-wrap">
            <table class="compare-table">
                <thead>
                    <tr>
                        <th>Especificação</th>
                        ${cars.map(c => `
                            <td>
                                <div class="compare-car-head">
                                    <img src="${c.image}" alt="${c.brand} ${c.model}">
                                    <span class="vehicle-card__brand">${c.brand}</span>
                                    <h4>${c.model}</h4>
                                </div>
                            </td>
                        `).join("")}
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <th>Preço</th>
                        ${cars.map(c => `<td class="${c.price === minPrice ? "compare-winner" : ""}" style="font-family: var(--font-tech); font-size: 1.05rem;">${formatBRL(c.price)}</td>`).join("")}
                    </tr>
                    <tr>
                        <th>Potência</th>
                        ${cars.map(c => `<td class="${c.power === maxPower ? "compare-winner" : ""}">${c.power} CV</td>`).join("")}
                    </tr>
                    <tr>
                        <th>0–100 km/h</th>
                        ${cars.map(c => `<td class="${c.zeroToHundred === minAccel ? "compare-winner" : ""}">${c.zeroToHundred} seg</td>`).join("")}
                    </tr>
                    <tr>
                        <th>Velocidade Máx.</th>
                        ${cars.map(c => `<td>${c.topSpeed}</td>`).join("")}
                    </tr>
                    <tr>
                        <th>Torque</th>
                        ${cars.map(c => `<td>${c.torque}</td>`).join("")}
                    </tr>
                    <tr>
                        <th>Motorização</th>
                        ${cars.map(c => `<td>${c.engine}</td>`).join("")}
                    </tr>
                    <tr>
                        <th>Câmbio</th>
                        ${cars.map(c => `<td>${c.transmission}</td>`).join("")}
                    </tr>
                    <tr>
                        <th>Tração</th>
                        ${cars.map(c => `<td>${c.drivetrain}</td>`).join("")}
                    </tr>
                    <tr>
                        <th>Quilometragem</th>
                        ${cars.map(c => `<td class="${c.km === minKm ? "compare-winner" : ""}">${formatKM(c.km)}</td>`).join("")}
                    </tr>
                    <tr>
                        <th>Ação</th>
                        ${cars.map(c => `
                            <td>
                                <button type="button" class="btn btn--racing btn--sm" onclick="closeModals(); openVehicleModal('${c.id}')">
                                    Ver Ficha
                                </button>
                            </td>
                        `).join("")}
                    </tr>
                </tbody>
            </table>
        </div>
    `;

    document.getElementById("compare-modal").classList.remove("hidden");
    document.body.classList.add("modal-open");
}

/* =========================================================
   VEHICLE DETAIL MODAL
   ========================================================= */
function openVehicleModal(id) {
    const car = VEHICLES.find(v => v.id === id);
    if (!car) return;

    const modal = document.getElementById("vehicle-modal");
    const content = document.getElementById("vehicle-modal-content");
    const waMsg = `Olá! Vi a ficha técnica do ${car.brand} ${car.model} (${car.year}, ${formatBRL(car.price)}) no site da Apex Motors e gostaria de agendar uma visita ou receber uma proposta.`;

    content.innerHTML = `
        <div class="detail-top">
            <div class="detail-photo">
                <img src="${car.image}" alt="${car.brand} ${car.model}">
            </div>

            <div class="detail-summary">
                <span class="detail-summary__brand">${car.brand} • ${car.year}</span>
                <h2 class="detail-summary__title" id="modal-car-title">${car.model}</h2>
                <p class="detail-summary__version">${car.version}</p>
                <div class="detail-summary__price">${formatBRL(car.price)}</div>

                <div class="detail-cautelar">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4">
                        <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    <span>Laudo Cautelar 100% Aprovado • Pronta Entrega</span>
                </div>

                <p class="detail-summary__desc">${car.description}</p>

                <div class="detail-cta-stack">
                    <button type="button" class="btn btn--whatsapp-solid btn--full" onclick="openWhatsApp('${waMsg.replace(/'/g, "\\'")}')">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
                        </svg>
                        <span>Negociar via WhatsApp</span>
                    </button>
                    <button type="button" class="btn btn--outline btn--full" onclick="simulateThisCar('${car.id}')">
                        Simular Financiamento deste Veículo
                    </button>
                </div>
            </div>
        </div>

        <h3 class="detail-section-title">Telemetria & Ficha Técnica</h3>
        <div class="detail-specs-grid">
            <div class="detail-spec-box"><small>Motorização</small><strong>${car.engine}</strong></div>
            <div class="detail-spec-box"><small>Potência</small><strong>${car.power} CV</strong></div>
            <div class="detail-spec-box"><small>Torque Máximo</small><strong>${car.torque}</strong></div>
            <div class="detail-spec-box"><small>0 a 100 km/h</small><strong>${car.zeroToHundred} seg</strong></div>
            <div class="detail-spec-box"><small>Velocidade Máx.</small><strong>${car.topSpeed}</strong></div>
            <div class="detail-spec-box"><small>Câmbio</small><strong>${car.transmission}</strong></div>
            <div class="detail-spec-box"><small>Tração</small><strong>${car.drivetrain}</strong></div>
            <div class="detail-spec-box"><small>Quilometragem</small><strong>${formatKM(car.km)}</strong></div>
            <div class="detail-spec-box"><small>Combustível</small><strong>${car.fuel}</strong></div>
            <div class="detail-spec-box"><small>Cor Externa</small><strong>${car.color}</strong></div>
            <div class="detail-spec-box"><small>Ano / Modelo</small><strong>${car.year}</strong></div>
            <div class="detail-spec-box"><small>Placa</small><strong>${car.plateEnd}</strong></div>
        </div>

        <h3 class="detail-section-title">Opcionais & Pacotes Esportivos</h3>
        <div class="detail-features">
            ${car.features.map(f => `<span class="feature-chip">✓ ${f}</span>`).join("")}
        </div>
    `;

    modal.classList.remove("hidden");
    document.body.classList.add("modal-open");
}

function simulateThisCar(id) {
    closeModals();
    state.simVehicleId = id;
    const simSelect = document.getElementById("sim-vehicle-select");
    if (simSelect) simSelect.value = id;
    updateSimulator();
    document.getElementById("simulador")?.scrollIntoView({ behavior: "smooth" });
}

function closeModals() {
    document.getElementById("vehicle-modal")?.classList.add("hidden");
    document.getElementById("compare-modal")?.classList.add("hidden");
    document.body.classList.remove("modal-open");
}

/* =========================================================
   FINANCING SIMULATOR
   ========================================================= */
function populateVehicleSelects() {
    const simSelect = document.getElementById("sim-vehicle-select");
    const leadSelect = document.getElementById("lead-vehicle");

    if (simSelect) {
        simSelect.innerHTML = VEHICLES.map(v =>
            `<option value="${v.id}">${v.brand} ${v.model} (${v.year}) — ${formatBRL(v.price)}</option>`
        ).join("");
        simSelect.value = state.simVehicleId;
    }

    if (leadSelect) {
        const lastOption = leadSelect.querySelector('option[value="Vender ou Consignar meu Veículo"]');
        VEHICLES.forEach(v => {
            const opt = document.createElement("option");
            opt.value = `${v.brand} ${v.model} (${v.year})`;
            opt.textContent = `${v.brand} ${v.model} — ${formatBRL(v.price)}`;
            leadSelect.insertBefore(opt, lastOption);
        });
    }
}

function updateSimulator() {
    const car = VEHICLES.find(v => v.id === state.simVehicleId) || VEHICLES[0];
    const { downValue, financed, installment } = calcMonthlyPayment(car.price, state.simDownPct, state.simMonths);

    document.getElementById("sim-car-name").textContent = `${car.brand} ${car.model}`;
    document.getElementById("sim-downpayment-label").textContent = `${state.simDownPct}% • ${formatBRL(downValue)}`;
    document.getElementById("sim-monthly-value").textContent = formatBRL(installment);
    document.getElementById("sim-monthly-sub").textContent = `em ${state.simMonths}x fixas mensais`;
    document.getElementById("sim-total-price").textContent = formatBRL(car.price);
    document.getElementById("sim-downpayment-val").textContent = formatBRL(downValue);
    document.getElementById("sim-financed-val").textContent = formatBRL(financed);
}

/* =========================================================
   INITIALIZATION & EVENT LISTENERS
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
    populateVehicleSelects();
    updateCategoryCounts();
    syncFilterUI();
    renderCatalog();
    updateSimulator();

    // Header scroll state & active nav highlight
    const header = document.getElementById("header");
    window.addEventListener("scroll", () => {
        header?.classList.toggle("scrolled", window.scrollY > 30);
    });

    // Mobile Menu
    const navMenu = document.getElementById("nav-menu");
    const navToggle = document.getElementById("nav-toggle");
    const navClose = document.getElementById("nav-close");

    navToggle?.addEventListener("click", () => navMenu?.classList.add("open"));
    navClose?.addEventListener("click", () => navMenu?.classList.remove("open"));
    document.querySelectorAll(".nav__link").forEach(link => {
        link.addEventListener("click", () => navMenu?.classList.remove("open"));
    });

    // Quick Search in Hero
    const quickForm = document.getElementById("quick-search-form");
    quickForm?.addEventListener("submit", e => {
        e.preventDefault();
        state.search = document.getElementById("hero-search-input").value;
        state.brand = document.getElementById("hero-brand-select").value;
        state.category = document.getElementById("hero-category-select").value;
        state.onlyFavorites = false;
        syncFilterUI();
        renderCatalog();
        document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth" });
    });

    // Brand Chips Strip
    document.querySelectorAll(".brand-chip").forEach(chip => {
        chip.addEventListener("click", () => {
            const clickedBrand = chip.dataset.brand;
            state.brand = state.brand === clickedBrand ? "all" : clickedBrand;
            state.onlyFavorites = false;
            syncFilterUI();
            renderCatalog();
            document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth" });
        });
    });

    // Category Tabs
    document.querySelectorAll(".cat-tab").forEach(tab => {
        tab.addEventListener("click", () => {
            state.category = tab.dataset.category;
            state.onlyFavorites = false;
            syncFilterUI();
            renderCatalog();
        });
    });

    // Footer Category Links
    document.querySelectorAll(".footer-cat-link").forEach(link => {
        link.addEventListener("click", () => {
            state.category = link.dataset.category;
            state.brand = "all";
            state.onlyFavorites = false;
            syncFilterUI();
            renderCatalog();
        });
    });

    // Toolbar Inputs
    document.getElementById("catalog-search")?.addEventListener("input", e => {
        state.search = e.target.value;
        renderCatalog();
    });

    document.getElementById("catalog-brand")?.addEventListener("change", e => {
        state.brand = e.target.value;
        syncFilterUI();
        renderCatalog();
    });

    document.getElementById("catalog-sort")?.addEventListener("change", e => {
        state.sort = e.target.value;
        renderCatalog();
    });

    document.getElementById("reset-filters")?.addEventListener("click", resetAllFilters);
    document.getElementById("empty-reset-btn")?.addEventListener("click", resetAllFilters);

    // Favorites filter toggle in header
    document.getElementById("btn-favorites-filter")?.addEventListener("click", () => {
        if (state.favorites.length === 0 && !state.onlyFavorites) {
            showToast("Você ainda não favoritou nenhum veículo. Clique no coração em qualquer carro.");
            return;
        }
        state.onlyFavorites = !state.onlyFavorites;
        syncFilterUI();
        renderCatalog();
        document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth" });
    });

    // Compare Bar Actions
    document.getElementById("compare-open-btn")?.addEventListener("click", openCompareModal);
    document.getElementById("compare-clear-btn")?.addEventListener("click", () => {
        state.compare = [];
        renderCompareBar();
        renderCatalog();
    });

    // Modal Closers
    document.getElementById("vehicle-modal-close")?.addEventListener("click", closeModals);
    document.getElementById("compare-modal-close")?.addEventListener("click", closeModals);

    ["vehicle-modal", "compare-modal"].forEach(id => {
        const el = document.getElementById(id);
        el?.addEventListener("click", e => {
            if (e.target === el) closeModals();
        });
    });

    document.addEventListener("keydown", e => {
        if (e.key === "Escape") closeModals();
    });

    // Financing Simulator Listeners
    document.getElementById("sim-vehicle-select")?.addEventListener("change", e => {
        state.simVehicleId = e.target.value;
        updateSimulator();
    });

    document.getElementById("sim-downpayment")?.addEventListener("input", e => {
        state.simDownPct = Number(e.target.value);
        updateSimulator();
    });

    document.querySelectorAll(".month-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".month-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            state.simMonths = Number(btn.dataset.months);
            updateSimulator();
        });
    });

    document.getElementById("sim-whatsapp-btn")?.addEventListener("click", () => {
        const car = VEHICLES.find(v => v.id === state.simVehicleId) || VEHICLES[0];
        const { downValue, financed, installment } = calcMonthlyPayment(car.price, state.simDownPct, state.simMonths);
        const msg =
            `Olá! Fiz uma simulação no site da Apex Motors:\n` +
            `• Veículo: ${car.brand} ${car.model} (${car.year})\n` +
            `• Valor: ${formatBRL(car.price)}\n` +
            `• Entrada (${state.simDownPct}%): ${formatBRL(downValue)}\n` +
            `• Saldo: ${formatBRL(financed)} em ${state.simMonths}x (est. ${formatBRL(installment)}/mês)\n` +
            `Gostaria de consultar aprovação!`;
        openWhatsApp(msg);
    });

    // Contact Form Submission
    const contactForm = document.getElementById("contact-form");
    contactForm?.addEventListener("submit", e => {
        e.preventDefault();
        const name = document.getElementById("lead-name").value.trim();
        const phone = document.getElementById("lead-phone").value.trim();
        const vehicle = document.getElementById("lead-vehicle").value;
        const message = document.getElementById("lead-message").value.trim();

        if (!name || !phone) {
            showToast("Preencha seu nome e WhatsApp para agendar o atendimento.");
            return;
        }

        const waMsg =
            `Olá! Sou ${name} (${phone}).\n` +
            `Interesse: ${vehicle}.\n` +
            (message ? `Mensagem: ${message}` : `Gostaria de agendar um atendimento VIP no showroom.`);

        showToast("Solicitação enviada! Redirecionando para nosso consultor VIP...");
        contactForm.reset();
        setTimeout(() => openWhatsApp(waMsg), 600);
    });

    // Click-to-copy Contact Cards
    document.querySelectorAll(".copyable").forEach(card => {
        card.addEventListener("click", () => {
            const text = card.dataset.copy;
            if (!text) return;
            if (navigator.clipboard) {
                navigator.clipboard.writeText(text).then(() => {
                    showToast(`Copiado: ${text}`);
                });
            }
        });
    });
});
