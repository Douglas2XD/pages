/* =========================================================
   AURA FIT — MODA FITNESS FEMININA
   Catálogo Interativo, Sacola Lateral, Cupom AURA10 e Guia de Medidas
   ========================================================= */

const AURA_WHATSAPP = "5511977774500";
const FREE_SHIPPING_MIN = 299;

const PRODUCTS = [
    {
        id: "conjunto-power-pink",
        name: "Conjunto Power Seamless Rosa Pink",
        category: "Conjuntos",
        color: "Rosa",
        colorLabel: "Rosa Pink Vibrante",
        price: 219.90,
        oldPrice: 269.90,
        badge: "MAIS VENDIDO",
        badgeTone: "pink",
        image: "images/prod-conjunto-pink.jpg",
        sizes: ["P", "M", "G", "GG"],
        fabric: "Poliamida Texturizada 310g",
        compression: "Alta Compressão",
        description: "Conjunto de top anatômico e short de cós alto em poliamida texturizada rosa pink. Desenvolvido para treino de força com zero transparência e toque gelado.",
        specs: ["Zero Transparência", "Bojo Removível", "UV50+", "Cós Alto Anatômico"]
    },
    {
        id: "conjunto-biker-lavanda",
        name: "Conjunto Biker Sculpt Lavanda",
        category: "Conjuntos",
        color: "Roxo",
        colorLabel: "Roxo Lavanda",
        price: 209.90,
        oldPrice: 249.90,
        badge: "LANÇAMENTO",
        badgeTone: "purple",
        image: "images/prod-conjunto-lilas.jpg",
        sizes: ["P", "M", "G", "GG"],
        fabric: "Poliamida Trilobal 300g",
        compression: "Média/Alta Compressão",
        description: "Top nadador confortável + bermuda biker em tom lilás lavanda exclusivo. Não enrola na coxa durante corrida, crossfit ou funcional.",
        specs: ["Não Enrola na Perna", "Secagem Rápida", "Toque Macio", "Proteção UV50+"]
    },
    {
        id: "legging-sculpt-fucsia",
        name: "Legging Sculpt Fúcsia Listras",
        category: "Leggings",
        color: "Rosa",
        colorLabel: "Fúcsia / Roxo-Rosa",
        price: 159.90,
        oldPrice: 199.90,
        badge: "20% OFF",
        badgeTone: "pink",
        image: "images/prod-legging-fucsia.jpg",
        sizes: ["P", "M", "G", "GG"],
        fabric: "Poliamida Supplex 310g",
        compression: "Alta Compressão",
        description: "Calça legging fúcsia vibrante com listras esportivas laterais que alongam a silhueta. Cós duplo reforçado e tecido zero transparência no agachamento.",
        specs: ["Zero Transparência", "Modela a Cintura", "Listras Esportivas", "Elastano Lycra®"]
    },
    {
        id: "babylook-dryfit-pink",
        name: "Blusa Baby-Look Dry-Fit Pink",
        category: "Blusas",
        color: "Rosa",
        colorLabel: "Rosa Chiclete",
        price: 89.90,
        oldPrice: 114.90,
        badge: "DRY-TECH",
        badgeTone: "pink",
        image: "images/prod-babylook-pink.jpg",
        sizes: ["P", "M", "G", "GG"],
        fabric: "Microfibra Dry-Fit Furadinha",
        compression: "Leve / Soltinha",
        description: "Baby-look ultraleve com recorte acinturado e tecido respirável que evapora o suor em segundos. Combina perfeitamente com leggings roxas ou pretas.",
        specs: ["Respirabilidade Total", "Não Precisa Passar", "Antiodor", "UV50+"]
    },
    {
        id: "top-nadador-impact",
        name: "Top Nadador High-Impact Black",
        category: "Tops",
        color: "Preto",
        colorLabel: "Preto Obsidian",
        price: 99.90,
        oldPrice: 129.90,
        badge: "ALTA SUSTENTAÇÃO",
        badgeTone: "purple",
        image: "images/prod-top-nadador.jpg",
        sizes: ["P", "M", "G"],
        fabric: "Poliamida Power 320g",
        compression: "Sustentação Firme",
        description: "Top nadador com base larga reforçada e alças confortáveis para treinos intensos de corrida, jump e musculação.",
        specs: ["Base Larga Firme", "Bojo Removível", "Costas Nadador", "Secagem Rápida"]
    },
    {
        id: "camiseta-glow-magenta",
        name: "Camiseta Dry-Fit Glow Magenta",
        category: "Blusas",
        color: "Rosa",
        colorLabel: "Magenta Vibrante",
        price: 94.90,
        oldPrice: 119.90,
        badge: "NOVIDADE",
        badgeTone: "pink",
        image: "images/prod-camiseta-magenta.jpg",
        sizes: ["P", "M", "G", "GG"],
        fabric: "Poliamida Ice-Touch",
        compression: "Conforto",
        description: "Camiseta fitness em tom rosa-magenta com brilho suave acetinado, toque gelado e caimento perfeito para treinar com leveza.",
        specs: ["Toque Gelado", "Cor Não Desbota", "Proteção UV50+", "Leveza Extrema"]
    },
    {
        id: "conjunto-studio-zen",
        name: "Conjunto Studio Flex Grafite & Ameixa",
        category: "Conjuntos",
        color: "Roxo",
        colorLabel: "Grafite / Ameixa",
        price: 229.90,
        oldPrice: 279.90,
        badge: "YOGA & PILATES",
        badgeTone: "purple",
        image: "images/prod-studio-yoga.jpg",
        sizes: ["P", "M", "G"],
        fabric: "Poliamida Soft-Stretch",
        compression: "Média Compressão",
        description: "Conjunto minimalista de top + legging com recortes estratégicos em tela para máxima flexibilidade em yoga, pilates e treino funcional.",
        specs: ["Elasticidade 4D", "Recorte Respirável", "Zero Transparência", "Toque Aveludado"]
    },
    {
        id: "legging-sculpt-black",
        name: "Legging High-Waist Sculpt Preta",
        category: "Leggings",
        color: "Preto",
        colorLabel: "Preto Intenso",
        price: 149.90,
        oldPrice: 179.90,
        badge: "ESSENCIAL",
        badgeTone: "purple",
        image: "images/prod-legging-sculpt.jpg",
        sizes: ["P", "M", "G", "GG"],
        fabric: "Poliamida Blackout 320g",
        compression: "Alta Compressão",
        description: "A legging preta definitiva que toda mulher precisa: blackout real, não junta pelos, não desbota e combina com qualquer top rosa ou roxo.",
        specs: ["Tecido Blackout", "Não Junta Pelos", "Cós Alto 11cm", "Zero Transparência"]
    }
];

/* =========================================================
   ESTADO DA LOJA
   ========================================================= */
const shopState = {
    category: "all",
    color: "all",
    size: "all",
    search: "",
    sort: "featured",
    onlyFavs: false,
    favorites: JSON.parse(localStorage.getItem("aura_favs") || "[]"),
    cart: JSON.parse(localStorage.getItem("aura_cart") || "[]"),
    selectedSizes: {}, // productId -> size escolhido no card
    couponApplied: false
};

/* =========================================================
   HELPERS
   ========================================================= */
function formatPrice(num) {
    return new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL"
    }).format(num);
}

function openAuraWhatsApp(message) {
    const url = `https://wa.me/${AURA_WHATSAPP}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener");
}

function showAuraToast(msg) {
    const wrap = document.getElementById("toast-wrap");
    if (!wrap) return;
    const t = document.createElement("div");
    t.className = "aura-toast";
    t.textContent = msg;
    wrap.appendChild(t);
    setTimeout(() => {
        t.style.opacity = "0";
        t.style.transition = "opacity 0.25s ease";
        setTimeout(() => t.remove(), 260);
    }, 2800);
}

function persistCart() {
    localStorage.setItem("aura_cart", JSON.stringify(shopState.cart));
}

/* =========================================================
   CATÁLOGO & FILTROS
   ========================================================= */
function getFilteredProducts() {
    let list = [...PRODUCTS];

    if (shopState.onlyFavs) {
        list = list.filter(p => shopState.favorites.includes(p.id));
    }

    if (shopState.category !== "all") {
        list = list.filter(p => p.category === shopState.category);
    }

    if (shopState.color !== "all") {
        list = list.filter(p => p.color === shopState.color);
    }

    if (shopState.size !== "all") {
        list = list.filter(p => p.sizes.includes(shopState.size));
    }

    if (shopState.search.trim() !== "") {
        const q = shopState.search.toLowerCase().trim();
        list = list.filter(p =>
            `${p.name} ${p.category} ${p.color} ${p.colorLabel} ${p.fabric} ${p.description}`
                .toLowerCase()
                .includes(q)
        );
    }

    switch (shopState.sort) {
        case "price-asc":
            list.sort((a, b) => a.price - b.price);
            break;
        case "price-desc":
            list.sort((a, b) => b.price - a.price);
            break;
        case "discount":
            list.sort((a, b) => (b.oldPrice - b.price) - (a.oldPrice - a.price));
            break;
        default:
            break;
    }

    return list;
}

function renderProducts() {
    const grid = document.getElementById("products-grid");
    const empty = document.getElementById("shop-empty");
    const countEl = document.getElementById("products-count");
    if (!grid) return;

    const list = getFilteredProducts();

    if (countEl) {
        const suffix = shopState.onlyFavs ? " favoritas" : "";
        countEl.innerHTML = `Mostrando <strong>${list.length}</strong> de ${PRODUCTS.length} peças${suffix}`;
    }

    if (list.length === 0) {
        grid.innerHTML = "";
        empty.classList.remove("hidden");
        return;
    }

    empty.classList.add("hidden");

    grid.innerHTML = list.map(p => {
        const liked = shopState.favorites.includes(p.id);
        const currentSize = shopState.selectedSizes[p.id] || p.sizes[1] || p.sizes[0];
        const pixPrice = p.price * 0.9;
        const badgeClass = p.badgeTone === "purple" ? "p-tag--purple" : "p-tag--pink";

        return `
            <article class="p-card">
                <div class="p-card__media" onclick="openProductModal('${p.id}')">
                    <img src="${p.image}" alt="${p.name}" loading="lazy">
                    <div class="p-card__tags">
                        <span class="p-tag ${badgeClass}">${p.badge}</span>
                    </div>
                    <button type="button"
                            class="p-card__fav ${liked ? "liked" : ""}"
                            onclick="event.stopPropagation(); toggleFavorite('${p.id}')"
                            aria-label="Favoritar ${p.name}">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="${liked ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2.1">
                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                        </svg>
                    </button>
                </div>

                <div class="p-card__body">
                    <span class="p-card__cat">${p.category} • ${p.colorLabel}</span>
                    <h3 class="p-card__title" onclick="openProductModal('${p.id}')">${p.name}</h3>

                    <div class="p-card__sizes" aria-label="Selecionar tamanho">
                        ${p.sizes.map(sz => `
                            <button type="button"
                                    class="size-chip ${sz === currentSize ? "selected" : ""}"
                                    onclick="pickCardSize('${p.id}', '${sz}')">
                                ${sz}
                            </button>
                        `).join("")}
                    </div>

                    <div class="p-card__prices">
                        <span class="p-price-old">${formatPrice(p.oldPrice)}</span>
                        <span class="p-price-now">${formatPrice(p.price)}</span>
                        <span class="p-price-pix">${formatPrice(pixPrice)} no PIX (10% OFF)</span>
                    </div>

                    <div class="p-card__actions">
                        <button type="button" class="btn btn--soft-purple" onclick="openProductModal('${p.id}')">
                            Detalhes
                        </button>
                        <button type="button" class="btn btn--gradient" onclick="addToCart('${p.id}')">
                            + Sacola
                        </button>
                    </div>
                </div>
            </article>
        `;
    }).join("");
}

function pickCardSize(productId, size) {
    shopState.selectedSizes[productId] = size;
    renderProducts();
}

function toggleFavorite(id) {
    const idx = shopState.favorites.indexOf(id);
    const prod = PRODUCTS.find(p => p.id === id);
    if (idx === -1) {
        shopState.favorites.push(id);
        showAuraToast(`${prod.name} salvo nos favoritos!`);
    } else {
        shopState.favorites.splice(idx, 1);
        showAuraToast(`${prod.name} removido dos favoritos.`);
    }
    localStorage.setItem("aura_favs", JSON.stringify(shopState.favorites));
    syncHeaderCounters();
    renderProducts();
}

function syncFilterControls() {
    document.querySelectorAll(".cat-pill").forEach(btn => {
        const active = btn.dataset.cat === shopState.category;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-selected", active ? "true" : "false");
    });

    document.querySelectorAll(".color-dot").forEach(dot => {
        dot.classList.toggle("active", dot.dataset.color === shopState.color);
    });

    const sizeSel = document.getElementById("shop-size");
    if (sizeSel) sizeSel.value = shopState.size;

    const sortSel = document.getElementById("shop-sort");
    if (sortSel) sortSel.value = shopState.sort;

    const searchEl = document.getElementById("shop-search");
    if (searchEl && searchEl.value !== shopState.search) {
        searchEl.value = shopState.search;
    }

    document.getElementById("fav-filter-btn")?.classList.toggle("active", shopState.onlyFavs);
}

function resetShopFilters() {
    shopState.category = "all";
    shopState.color = "all";
    shopState.size = "all";
    shopState.search = "";
    shopState.sort = "featured";
    shopState.onlyFavs = false;
    syncFilterControls();
    renderProducts();
}

/* =========================================================
   MODAL QUICK VIEW DO PRODUTO
   ========================================================= */
let modalSelectedSize = "M";

function openProductModal(id) {
    const p = PRODUCTS.find(item => item.id === id);
    if (!p) return;

    modalSelectedSize = shopState.selectedSizes[p.id] || p.sizes[1] || p.sizes[0];
    const pix = p.price * 0.9;
    const body = document.getElementById("pm-body");

    body.innerHTML = `
        <div class="pm-grid">
            <div class="pm-photo">
                <img src="${p.image}" alt="${p.name}">
            </div>

            <div>
                <span class="p-card__cat">${p.category} • ${p.colorLabel}</span>
                <h2 class="pm-title" id="pm-title">${p.name}</h2>
                <div class="pm-price">${formatPrice(p.price)}</div>
                <p class="pm-pix-note">${formatPrice(pix)} no PIX ou até 6x de ${formatPrice(p.price / 6)} sem juros</p>

                <p class="pm-desc">${p.description}</p>

                <div class="pm-specs">
                    <span class="pm-spec-chip">${p.fabric}</span>
                    <span class="pm-spec-chip">${p.compression}</span>
                    ${p.specs.map(s => `<span class="pm-spec-chip">✓ ${s}</span>`).join("")}
                </div>

                <label style="font-size:0.82rem; font-weight:700; color:var(--ink-mid);">Selecione o tamanho:</label>
                <div class="pm-size-row" id="pm-size-row">
                    ${p.sizes.map(sz => `
                        <button type="button"
                                class="pm-size-btn ${sz === modalSelectedSize ? "active" : ""}"
                                onclick="selectModalSize('${p.id}', '${sz}', this)">
                            ${sz}
                        </button>
                    `).join("")}
                </div>

                <div class="pm-cta-stack">
                    <button type="button" class="btn btn--gradient btn--full" onclick="addToCart('${p.id}', modalSelectedSize); closeProductModal(); openCartDrawer();">
                        Adicionar à Sacola
                    </button>
                    <button type="button" class="btn btn--soft-purple btn--full" onclick="buySingleOnWhatsApp('${p.id}')">
                        Comprar Direto no WhatsApp
                    </button>
                </div>
            </div>
        </div>
    `;

    document.getElementById("product-modal").classList.remove("hidden");
    document.body.classList.add("locked");
}

function selectModalSize(productId, sz, btnEl) {
    modalSelectedSize = sz;
    shopState.selectedSizes[productId] = sz;
    document.querySelectorAll("#pm-size-row .pm-size-btn").forEach(b => b.classList.remove("active"));
    btnEl.classList.add("active");
}

function buySingleOnWhatsApp(id) {
    const p = PRODUCTS.find(item => item.id === id);
    if (!p) return;
    const msg = `Olá! Quero comprar na Aura Fit:\n• Peça: ${p.name}\n• Cor: ${p.colorLabel}\n• Tamanho: ${modalSelectedSize}\n• Valor: ${formatPrice(p.price)} (ou 10% OFF no PIX)`;
    openAuraWhatsApp(msg);
}

function closeProductModal() {
    document.getElementById("product-modal")?.classList.add("hidden");
    document.body.classList.remove("locked");
}

/* =========================================================
   SACOLA DE COMPRAS (CART DRAWER)
   ========================================================= */
function addToCart(productId, forcedSize = null) {
    const p = PRODUCTS.find(item => item.id === productId);
    if (!p) return;

    const size = forcedSize || shopState.selectedSizes[productId] || p.sizes[1] || p.sizes[0];
    const existing = shopState.cart.find(item => item.id === productId && item.size === size);

    if (existing) {
        existing.qty += 1;
    } else {
        shopState.cart.push({ id: p.id, size, qty: 1 });
    }

    persistCart();
    syncHeaderCounters();
    renderCartDrawer();
    showAuraToast(`${p.name} (Tam. ${size}) adicionado à sacola!`);
}

function updateCartQty(index, delta) {
    const item = shopState.cart[index];
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
        shopState.cart.splice(index, 1);
    }
    persistCart();
    syncHeaderCounters();
    renderCartDrawer();
}

function removeCartItem(index) {
    shopState.cart.splice(index, 1);
    persistCart();
    syncHeaderCounters();
    renderCartDrawer();
}

function syncHeaderCounters() {
    const totalQty = shopState.cart.reduce((sum, i) => sum + i.qty, 0);
    const cartCounter = document.getElementById("cart-counter");
    const drawerCount = document.getElementById("drawer-count");
    const favCounter = document.getElementById("fav-counter");

    if (cartCounter) cartCounter.textContent = totalQty;
    if (drawerCount) drawerCount.textContent = totalQty;
    if (favCounter) favCounter.textContent = shopState.favorites.length;
}

function renderCartDrawer() {
    const container = document.getElementById("cart-items");
    const subtotalEl = document.getElementById("cart-subtotal");
    const discountRow = document.getElementById("cart-discount-row");
    const discountEl = document.getElementById("cart-discount");
    const shippingEl = document.getElementById("cart-shipping");
    const totalEl = document.getElementById("cart-total");
    const shipText = document.getElementById("shipping-text");
    const shipFill = document.getElementById("shipping-fill");

    if (!container) return;

    let subtotal = 0;

    if (shopState.cart.length === 0) {
        container.innerHTML = `<div class="cart-empty">Sua sacola está vazia.<br>Escolha um look rosa ou roxo na coleção!</div>`;
    } else {
        container.innerHTML = shopState.cart.map((entry, idx) => {
            const p = PRODUCTS.find(item => item.id === entry.id);
            if (!p) return "";
            const lineTotal = p.price * entry.qty;
            subtotal += lineTotal;

            return `
                <div class="cart-row">
                    <img src="${p.image}" alt="${p.name}">
                    <div>
                        <div class="cart-row__title">${p.name}</div>
                        <div class="cart-row__meta">Tam. ${entry.size} • ${p.colorLabel}</div>
                        <div class="cart-row__bottom">
                            <div class="qty-box">
                                <button type="button" onclick="updateCartQty(${idx}, -1)" aria-label="Diminuir quantidade">−</button>
                                <span>${entry.qty}</span>
                                <button type="button" onclick="updateCartQty(${idx}, 1)" aria-label="Aumentar quantidade">+</button>
                            </div>
                            <strong>${formatPrice(lineTotal)}</strong>
                            <button type="button" class="remove-link" onclick="removeCartItem(${idx})">Remover</button>
                        </div>
                    </div>
                </div>
            `;
        }).join("");
    }

    const discount = shopState.couponApplied ? subtotal * 0.1 : 0;
    const afterDiscount = Math.max(0, subtotal - discount);
    const freeShip = afterDiscount >= FREE_SHIPPING_MIN;
    const remaining = Math.max(0, FREE_SHIPPING_MIN - afterDiscount);
    const pct = Math.min(100, (afterDiscount / FREE_SHIPPING_MIN) * 100);

    if (shipFill) shipFill.style.width = `${pct}%`;
    if (shipText) {
        if (afterDiscount === 0) {
            shipText.innerHTML = `Adicione <strong>${formatPrice(FREE_SHIPPING_MIN)}</strong> para ganhar <strong>Frete Grátis</strong>!`;
        } else if (freeShip) {
            shipText.innerHTML = `Parabéns! Você ganhou <strong>Frete Grátis</strong> neste pedido!`;
        } else {
            shipText.innerHTML = `Faltam apenas <strong>${formatPrice(remaining)}</strong> para <strong>Frete Grátis</strong>!`;
        }
    }

    subtotalEl.textContent = formatPrice(subtotal);
    if (shopState.couponApplied && subtotal > 0) {
        discountRow.classList.remove("hidden");
        discountEl.textContent = `- ${formatPrice(discount)}`;
    } else {
        discountRow.classList.add("hidden");
    }

    shippingEl.textContent = subtotal === 0 ? "A calcular" : (freeShip ? "GRÁTIS" : "R$ 19,90");
    const finalTotal = subtotal === 0 ? 0 : afterDiscount + (freeShip ? 0 : 19.90);
    totalEl.textContent = formatPrice(finalTotal);
}

function openCartDrawer() {
    renderCartDrawer();
    document.getElementById("cart-drawer-backdrop")?.classList.remove("hidden");
    document.body.classList.add("locked");
}

function closeCartDrawer() {
    document.getElementById("cart-drawer-backdrop")?.classList.add("hidden");
    document.body.classList.remove("locked");
}

/* =========================================================
   BOOT & LISTENERS
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
    // Atualiza contadores das abas de categoria
    document.querySelectorAll(".cat-count").forEach(el => {
        const c = el.dataset.catCount;
        el.textContent = c === "all" ? PRODUCTS.length : PRODUCTS.filter(p => p.category === c).length;
    });

    syncHeaderCounters();
    syncFilterControls();
    renderProducts();
    renderCartDrawer();

    // Header scroll
    const header = document.getElementById("header");
    window.addEventListener("scroll", () => {
        header?.classList.toggle("scrolled", window.scrollY > 24);
    });

    // Menu mobile
    const navDrawer = document.getElementById("nav-drawer");
    document.getElementById("menu-toggle")?.addEventListener("click", () => navDrawer?.classList.add("open"));
    document.getElementById("nav-close")?.addEventListener("click", () => navDrawer?.classList.remove("open"));
    document.querySelectorAll(".nav__link").forEach(l => l.addEventListener("click", () => navDrawer?.classList.remove("open")));

    // Abas de categoria
    document.querySelectorAll(".cat-pill").forEach(btn => {
        btn.addEventListener("click", () => {
            shopState.category = btn.dataset.cat;
            shopState.onlyFavs = false;
            syncFilterControls();
            renderProducts();
        });
    });

    // Links de categoria no footer
    document.querySelectorAll("[data-footer-cat]").forEach(link => {
        link.addEventListener("click", () => {
            shopState.category = link.dataset.footerCat;
            shopState.onlyFavs = false;
            syncFilterControls();
            renderProducts();
        });
    });

    // Filtro de cores
    document.querySelectorAll(".color-dot").forEach(dot => {
        dot.addEventListener("click", () => {
            shopState.color = dot.dataset.color;
            syncFilterControls();
            renderProducts();
        });
    });

    // Busca, Tamanho e Ordenação
    document.getElementById("shop-search")?.addEventListener("input", e => {
        shopState.search = e.target.value;
        renderProducts();
    });

    document.getElementById("shop-size")?.addEventListener("change", e => {
        shopState.size = e.target.value;
        renderProducts();
    });

    document.getElementById("shop-sort")?.addEventListener("change", e => {
        shopState.sort = e.target.value;
        renderProducts();
    });

    document.getElementById("shop-clear-btn")?.addEventListener("click", resetShopFilters);
    document.getElementById("empty-clear-shop")?.addEventListener("click", resetShopFilters);

    // Botão favoritos no header
    document.getElementById("fav-filter-btn")?.addEventListener("click", () => {
        if (shopState.favorites.length === 0 && !shopState.onlyFavs) {
            showAuraToast("Clique no coração em qualquer peça para salvar seus favoritos!");
            return;
        }
        shopState.onlyFavs = !shopState.onlyFavs;
        syncFilterControls();
        renderProducts();
        document.getElementById("colecao")?.scrollIntoView({ behavior: "smooth" });
    });

    // Modal & Cart Drawer controls
    document.getElementById("pm-close")?.addEventListener("click", closeProductModal);
    document.getElementById("product-modal")?.addEventListener("click", e => {
        if (e.target.id === "product-modal") closeProductModal();
    });

    document.getElementById("cart-open-btn")?.addEventListener("click", openCartDrawer);
    document.getElementById("cart-close-btn")?.addEventListener("click", closeCartDrawer);
    document.getElementById("cart-drawer-backdrop")?.addEventListener("click", e => {
        if (e.target.id === "cart-drawer-backdrop") closeCartDrawer();
    });

    document.addEventListener("keydown", e => {
        if (e.key === "Escape") {
            closeProductModal();
            closeCartDrawer();
        }
    });

    // Cupom AURA10
    document.getElementById("coupon-apply-btn")?.addEventListener("click", () => {
        const input = document.getElementById("coupon-input");
        const code = (input?.value || "").trim().toUpperCase();
        if (code === "AURA10") {
            shopState.couponApplied = true;
            renderCartDrawer();
            showAuraToast("Cupom AURA10 aplicado! 10% OFF liberado.");
        } else {
            showAuraToast("Cupom inválido. Experimente o cupom AURA10!");
        }
    });

    // Finalizar Pedido no WhatsApp
    document.getElementById("checkout-wa-btn")?.addEventListener("click", () => {
        if (shopState.cart.length === 0) {
            showAuraToast("Adicione pelo menos uma peça na sacola antes de finalizar!");
            return;
        }
        let subtotal = 0;
        const lines = shopState.cart.map(entry => {
            const p = PRODUCTS.find(item => item.id === entry.id);
            const sum = p.price * entry.qty;
            subtotal += sum;
            return `• ${entry.qty}x ${p.name} (Tam. ${entry.size}) — ${formatPrice(sum)}`;
        });
        const discount = shopState.couponApplied ? subtotal * 0.1 : 0;
        const after = subtotal - discount;
        const frete = after >= FREE_SHIPPING_MIN ? "GRÁTIS" : "R$ 19,90";
        const total = after + (after >= FREE_SHIPPING_MIN ? 0 : 19.90);

        const msg =
            `Olá Aura Fit! Quero finalizar meu pedido:\n` +
            `${lines.join("\n")}\n` +
            (shopState.couponApplied ? `Cupom AURA10: -${formatPrice(discount)}\n` : "") +
            `Frete: ${frete}\n` +
            `Total estimado: ${formatPrice(total)}`;

        openAuraWhatsApp(msg);
    });

    // Calculadora de Tamanho Ideal
    document.getElementById("size-calc-form")?.addEventListener("submit", e => {
        e.preventDefault();
        const waist = Number(document.getElementById("calc-waist").value) || 72;
        const hip = Number(document.getElementById("calc-hip").value) || 99;
        const fit = document.getElementById("calc-fit").value;

        let idx = 0; // 0=P, 1=M, 2=G, 3=GG
        if (hip <= 96 && waist <= 70) idx = 0;
        else if (hip <= 103 && waist <= 77) idx = 1;
        else if (hip <= 112 && waist <= 86) idx = 2;
        else idx = 3;

        if (fit === "conforto" && idx < 3) idx += 1;

        const labels = ["P (Manequim 36–38)", "M (Manequim 40)", "G (Manequim 42–44)", "GG (Manequim 46–48)"];
        document.getElementById("calc-result-size").textContent = labels[idx];
        showAuraToast(`Tamanho ideal calculado: ${labels[idx]}`);
    });

    // Formulário VIP / Contato
    document.getElementById("vip-contact-form")?.addEventListener("submit", e => {
        e.preventDefault();
        const name = document.getElementById("vip-name").value.trim();
        const phone = document.getElementById("vip-phone").value.trim();
        const text = document.getElementById("vip-msg").value.trim();
        if (!name || !phone) {
            showAuraToast("Preencha seu nome e WhatsApp para conversar com nossa consultora.");
            return;
        }
        const msg = `Olá Aura Fit! Sou ${name} (${phone}).\n${text || "Quero ajuda para escolher looks de treino!"}`;
        showAuraToast("Redirecionando para nossa consultora no WhatsApp...");
        e.target.reset();
        setTimeout(() => openAuraWhatsApp(msg), 500);
    });

    // Copiar pills (WhatsApp, Cupom, Instagram)
    document.querySelectorAll(".copy-pill").forEach(btn => {
        btn.addEventListener("click", () => {
            const val = btn.dataset.copy;
            if (val && navigator.clipboard) {
                navigator.clipboard.writeText(val).then(() => showAuraToast(`Copiado: ${val}`));
            }
        });
    });
});
