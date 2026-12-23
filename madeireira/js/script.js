/* ==========================================================================
   VIGA FORTE — Lógica Interativa da Landing Page
   - Catálogo com filtro por categoria + Lightbox de detalhes
   - Construtor de Lista de Orçamento com quantidades
   - Geração de resumo formatado + envio para WhatsApp
   ========================================================================== */

(() => {
    'use strict';

    // Número fictício para demonstração (substituir pelo WhatsApp real da madeireira)
    const DEMO_WHATSAPP_NUMBER = '5500999990000';
    const DEMO_ADDRESS_TEXT = 'Av. das Palmeiras, 480 — Centro, Cidade Modelo - UF (CEP 00000-000)';

    // Catálogo de Fotos e Modelos
    const CATALOG_ITEMS = [
        {
            id: 'madeiramento-telhado',
            category: 'madeiras',
            categoryLabel: 'Madeiras',
            badge: 'Pronta Entrega',
            title: 'Madeiramento Completo para Telhado',
            shortSpec: 'Vigas, linhas, caibros, ripas e tábuas selecionadas com opção de aparelhamento.',
            description: 'Madeiras estruturais de alta resistência mecânica, ideais para coberturas residenciais, galpões, varandas e pergolados. Disponíveis em bitolas padrão ou cortadas conforme o projeto.',
            image: 'images/madeiras-estruturais.jpg',
            tags: ['Várias Bitolas', 'Corte na Medida'],
            specs: [
                'Vigas, linhas, caibros, ripas e pranchas',
                'Opção bruta ou aparelhada/aplainada',
                'Madeira selecionada e alinhada',
                'Entrega com caminhão próprio na obra'
            ]
        },
        {
            id: 'porta-pivotante-ripada',
            category: 'portas',
            categoryLabel: 'Portas',
            badge: 'Mais Pedido',
            title: 'Porta Pivotante Ripada em Madeira Maciça',
            shortSpec: 'Imponência para a fachada com frisos verticais, pivô reforçado e acabamento premium.',
            description: 'Modelo contemporâneo produzido em madeira maciça selecionada para entradas principais. Pode ser fornecida completa com batente (forra), guarnições, pivô e puxador.',
            image: 'images/porta-pivotante.jpg',
            tags: ['Entrada Principal', 'Sob Medida'],
            specs: [
                'Larguras de 1,00m, 1,10m, 1,20m ou sob medida',
                'Frisos verticais com acabamento fino',
                'Compatível com puxador tubular e fechadura rolete',
                'Disponível com batente e guarnições combinando'
            ]
        },
        {
            id: 'porta-macica-almofadada',
            category: 'portas',
            categoryLabel: 'Portas',
            badge: 'Pronta Entrega',
            title: 'Porta Maciça Almofadada Clássica',
            shortSpec: 'Design atemporal em madeira nobre com encaixe firme e excelente isolamento.',
            description: 'Indicada para salas, quartos e áreas sociais, combina beleza natural da madeira com alta durabilidade. Acompanha opção de kit completo com forra, alisares e ferragens.',
            image: 'images/porta-almofadada.jpg',
            tags: ['Interna / Externa', 'Com Forra'],
            specs: [
                'Medidas padrão: 0,60m, 0,70m, 0,80m e 0,90m',
                'Madeira maciça seca com ótimo acabamento',
                'Pronta para aplicação de selador e verniz',
                'Kit completo com dobradiças e fechadura disponível'
            ]
        },
        {
            id: 'mesa-rustica-macica',
            category: 'moveis',
            categoryLabel: 'Móveis',
            badge: 'Marcenaria Própria',
            title: 'Mesa Rústica em Madeira Maciça + Banco',
            shortSpec: 'Tampo espesso com veios naturais em destaque e base reforçada sob medida.',
            description: 'Fabricada em nossa própria marcenaria para salas de jantar e áreas gourmet. Cada peça valoriza os desenhos naturais da madeira com proteção em verniz de alta resistência.',
            image: 'images/moveis-mesa.jpg',
            tags: ['6 a 12 Lugares', 'Personalizável'],
            specs: [
                'Comprimento e largura personalizados para seu espaço',
                'Opção com bancos ou cadeiras combinando',
                'Base em madeira maciça ou aço carbono preto',
                'Verniz acetinado, fosco ou alto brilho'
            ]
        },
        {
            id: 'aparador-ripado-madeira',
            category: 'moveis',
            categoryLabel: 'Móveis',
            badge: 'Sob Medida',
            title: 'Aparador Ripado em Madeira Nobre',
            shortSpec: 'Peça artesanal com portas ripadas, encaixes precisos e acabamento acetinado.',
            description: 'Ideal para hall de entrada, sala de estar ou apoio de jantar. Produzido sob encomenda em nossa marcenaria com escolha de tonalidade, divisões internas e medidas.',
            image: 'images/moveis-aparador.jpg',
            tags: ['Marcenaria Fina', 'Acabamento Premium'],
            specs: [
                'Portas ripadas com ferragens de abertura suave',
                'Produzido em madeira maciça selecionada',
                'Tonalidade natural, mel, imbuia ou nogueira',
                'Projeto adaptado às dimensões do ambiente'
            ]
        },
        {
            id: 'materiais-ferragens-obra',
            category: 'construcao',
            categoryLabel: 'Construção',
            badge: 'Linha Completa',
            title: 'Telhas, Ferragens, Vernizes e Acabamentos',
            shortSpec: 'Tudo para fixação, cobertura e proteção da madeira na mesma compra.',
            description: 'Linha completa de materiais para construção e acabamentos: telhas cerâmicas, seladores, vernizes marítimos, colas para madeira, dobradiças, fechaduras, pregos e parafusos.',
            image: 'images/materiais-construcao.jpg',
            tags: ['Pronta Entrega', 'Obra Completa'],
            specs: [
                'Telhas cerâmicas e acessórios de cobertura',
                'Vernizes, stains, seladores e cupinicidas',
                'Fechaduras, pivôs, dobradiças e puxadores',
                'Pregos, parafusos estruturais e ferramentas'
            ]
        }
    ];

    // Estado da Lista de Orçamento
    const quoteItems = new Map();
    let activeFilter = 'todos';
    let currentModalProductId = null;
    let lastGeneratedQuoteText = '';
    let toastTimer = null;

    // Elementos DOM
    const header = document.getElementById('header');
    const navMenu = document.getElementById('nav-menu');
    const menuBtn = document.getElementById('menu-btn');
    const navClose = document.getElementById('nav-close');
    const catalogGrid = document.getElementById('catalog-grid');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const quoteItemsList = document.getElementById('quote-items-list');
    const summaryCount = document.getElementById('summary-count');
    const headerQuoteCount = document.getElementById('header-quote-count');
    const headerQuotePill = document.getElementById('header-quote-pill');
    const floatingQuoteBar = document.getElementById('floating-quote-bar');
    const floatingQuoteCount = document.getElementById('floating-quote-count');
    const clearQuoteBtn = document.getElementById('clear-quote-btn');
    const quoteForm = document.getElementById('quote-form');
    const clientNameInput = document.getElementById('client-name');
    const clientPhoneInput = document.getElementById('client-phone');
    const clientCategorySelect = document.getElementById('client-category');
    const clientNotesInput = document.getElementById('client-notes');
    const toastEl = document.getElementById('toast');

    // Modais
    const productModal = document.getElementById('product-modal');
    const modalProductImg = document.getElementById('modal-product-img');
    const modalProductCat = document.getElementById('modal-product-cat');
    const modalProductTitle = document.getElementById('modal-product-title');
    const modalProductDesc = document.getElementById('modal-product-desc');
    const modalProductSpecs = document.getElementById('modal-product-specs');
    const modalAddQuoteBtn = document.getElementById('modal-add-quote-btn');

    const quoteConfirmModal = document.getElementById('quote-confirm-modal');
    const quotePreviewText = document.getElementById('quote-preview-text');
    const confirmSendWa = document.getElementById('confirm-send-wa');
    const confirmCopyText = document.getElementById('confirm-copy-text');

    /* ----------------------------------------------------------------------
       Helpers Visuais
       ---------------------------------------------------------------------- */
    function showToast(message) {
        if (!toastEl) return;
        toastEl.textContent = message;
        toastEl.classList.add('is-visible');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toastEl.classList.remove('is-visible');
        }, 2800);
    }

    function openModal(modalEl) {
        if (!modalEl) return;
        modalEl.classList.add('is-open');
        document.body.classList.add('modal-open');
    }

    function closeModal(modalEl) {
        if (!modalEl) return;
        modalEl.classList.remove('is-open');
        if (!document.querySelector('.modal.is-open')) {
            document.body.classList.remove('modal-open');
        }
    }

    function openWhatsAppWithText(text) {
        const url = `https://wa.me/${DEMO_WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
        window.open(url, '_blank', 'noopener,noreferrer');
    }

    /* ----------------------------------------------------------------------
       Renderização do Catálogo
       ---------------------------------------------------------------------- */
    function renderCatalog() {
        if (!catalogGrid) return;

        catalogGrid.innerHTML = CATALOG_ITEMS.map((item) => {
            const isHidden = activeFilter !== 'todos' && item.category !== activeFilter;
            const isAdded = quoteItems.has(item.id);

            return `
                <article class="model-card ${isHidden ? 'is-hidden' : ''}" data-category="${item.category}">
                    <div class="model-card__media" data-open-product="${item.id}" role="button" tabindex="0" aria-label="Ver detalhes de ${item.title}">
                        <img src="${item.image}" alt="${item.title}" loading="lazy">
                        <div class="model-card__badges">
                            <span class="badge badge--dark">${item.categoryLabel}</span>
                            <span class="badge badge--yellow">${item.badge}</span>
                        </div>
                        <span class="model-card__zoom" aria-hidden="true">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                                <circle cx="11" cy="11" r="8"></circle>
                                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                                <line x1="11" y1="8" x2="11" y2="14"></line>
                                <line x1="8" y1="11" x2="14" y2="11"></line>
                            </svg>
                        </span>
                    </div>
                    <div class="model-card__body">
                        <h3 class="model-card__title">${item.title}</h3>
                        <p class="model-card__spec">${item.shortSpec}</p>
                        <div class="model-card__meta">
                            ${item.tags.map((t) => `<span class="meta-tag">${t}</span>`).join('')}
                        </div>
                        <div class="model-card__actions">
                            <button type="button" class="btn btn--outline-dark btn--sm" data-open-product="${item.id}">
                                Detalhes
                            </button>
                            <button type="button" class="btn-quote-toggle ${isAdded ? 'is-added' : ''}" data-toggle-quote="${item.id}">
                                ${isAdded ? '✓ Na Lista' : '+ Orçar Modelo'}
                            </button>
                        </div>
                    </div>
                </article>
            `;
        }).join('');
    }

    function setFilter(filterKey) {
        activeFilter = filterKey;
        filterButtons.forEach((btn) => {
            btn.classList.toggle('is-active', btn.dataset.filter === filterKey);
        });
        renderCatalog();
    }

    /* ----------------------------------------------------------------------
       Lista de Orçamento (Estado & UI)
       ---------------------------------------------------------------------- */
    function addQuoteItem(id, name, category) {
        if (quoteItems.has(id)) {
            const current = quoteItems.get(id);
            current.qty += 1;
            quoteItems.set(id, current);
            showToast(`Quantidade atualizada: ${name} (${current.qty}x)`);
        } else {
            quoteItems.set(id, { id, name, category, qty: 1 });
            showToast(`Adicionado ao orçamento: ${name}`);
        }
        updateQuoteUI();
    }

    function toggleCatalogQuoteItem(productId) {
        const product = CATALOG_ITEMS.find((p) => p.id === productId);
        if (!product) return;

        if (quoteItems.has(product.id)) {
            quoteItems.delete(product.id);
            showToast(`Removido da lista: ${product.title}`);
        } else {
            quoteItems.set(product.id, {
                id: product.id,
                name: product.title,
                category: product.categoryLabel,
                qty: 1
            });
            showToast(`Adicionado ao orçamento: ${product.title}`);
        }
        updateQuoteUI();
    }

    function changeItemQty(id, delta) {
        if (!quoteItems.has(id)) return;
        const item = quoteItems.get(id);
        item.qty += delta;
        if (item.qty <= 0) {
            quoteItems.delete(id);
        } else {
            quoteItems.set(id, item);
        }
        updateQuoteUI();
    }

    function updateQuoteUI() {
        const itemsArray = Array.from(quoteItems.values());
        const totalUnits = itemsArray.reduce((acc, item) => acc + item.qty, 0);

        if (summaryCount) summaryCount.textContent = itemsArray.length;
        if (headerQuoteCount) headerQuoteCount.textContent = totalUnits;
        if (floatingQuoteCount) floatingQuoteCount.textContent = totalUnits;

        if (headerQuotePill) {
            headerQuotePill.classList.toggle('has-items', totalUnits > 0);
        }

        if (floatingQuoteBar) {
            floatingQuoteBar.classList.toggle('is-visible', totalUnits > 0);
        }

        if (quoteItemsList) {
            if (itemsArray.length === 0) {
                quoteItemsList.innerHTML = `
                    <div class="quote-empty">
                        <strong>Sua lista está vazia</strong>
                        Selecione modelos no catálogo acima ou use os botões rápidos abaixo para agilizar seu orçamento.
                    </div>
                `;
            } else {
                quoteItemsList.innerHTML = itemsArray.map((item) => `
                    <div class="quote-item">
                        <div class="quote-item__info">
                            <strong title="${item.name}">${item.name}</strong>
                            <small>${item.category}</small>
                        </div>
                        <div class="quote-item__controls">
                            <button type="button" class="qty-btn" data-qty-dec="${item.id}" aria-label="Diminuir quantidade">−</button>
                            <span class="qty-val">${item.qty}</span>
                            <button type="button" class="qty-btn" data-qty-inc="${item.id}" aria-label="Aumentar quantidade">+</button>
                            <button type="button" class="qty-remove" data-qty-rem="${item.id}" aria-label="Remover item">&times;</button>
                        </div>
                    </div>
                `).join('');
            }
        }

        // Sincroniza visual dos botões do catálogo e modal
        renderCatalog();
        syncProductModalButton();
    }

    /* ----------------------------------------------------------------------
       Lightbox de Produto
       ---------------------------------------------------------------------- */
    function openProductModal(productId) {
        const product = CATALOG_ITEMS.find((p) => p.id === productId);
        if (!product) return;

        currentModalProductId = product.id;
        modalProductImg.src = product.image;
        modalProductImg.alt = product.title;
        modalProductCat.textContent = `${product.categoryLabel} • ${product.badge}`;
        modalProductTitle.textContent = product.title;
        modalProductDesc.textContent = product.description;
        modalProductSpecs.innerHTML = product.specs.map((spec) => `<li>${spec}</li>`).join('');

        syncProductModalButton();
        openModal(productModal);
    }

    function syncProductModalButton() {
        if (!modalAddQuoteBtn || !currentModalProductId) return;
        const isAdded = quoteItems.has(currentModalProductId);
        modalAddQuoteBtn.textContent = isAdded
            ? '✓ Adicionado à Lista (Clique para remover)'
            : '+ Adicionar este modelo ao Orçamento';
        modalAddQuoteBtn.classList.toggle('btn--dark', isAdded);
        modalAddQuoteBtn.classList.toggle('btn--primary', !isAdded);
    }

    /* ----------------------------------------------------------------------
       Formulário de Orçamento & Resumo Formatado
       ---------------------------------------------------------------------- */
    function formatPhoneMask(value) {
        const digits = value.replace(/\D/g, '').slice(0, 11);
        if (digits.length <= 2) return digits;
        if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
        if (digits.length <= 10) return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
        return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
    }

    function buildQuoteSummaryText({ name, phone, category, delivery, notes }) {
        const lines = [
            'Olá! Gostaria de solicitar um orçamento na Viga Forte Madeiras:',
            '',
            `• Cliente: ${name}`,
            `• Telefone/WhatsApp: ${phone}`,
            `• Frente principal: ${category}`,
            `• Modalidade: ${delivery}`
        ];

        const itemsArray = Array.from(quoteItems.values());
        if (itemsArray.length > 0) {
            lines.push('', 'Itens selecionados:');
            itemsArray.forEach((item, index) => {
                lines.push(`${index + 1}. ${item.name} (${item.category}) — Qtd: ${item.qty}`);
            });
        }

        if (notes) {
            lines.push('', `Detalhes / Medidas:\n${notes}`);
        }

        lines.push('', 'Aguardo retorno com valores e prazo. Obrigado!');
        return lines.join('\n');
    }

    /* ----------------------------------------------------------------------
       Eventos Globais
       ---------------------------------------------------------------------- */
    // Scroll Header
    window.addEventListener('scroll', () => {
        if (header) {
            header.classList.toggle('is-scrolled', window.scrollY > 24);
        }
    }, { passive: true });

    // Menu Mobile
    function closeMobileMenu() {
        navMenu && navMenu.classList.remove('is-open');
    }

    menuBtn && menuBtn.addEventListener('click', () => {
        navMenu && navMenu.classList.add('is-open');
    });

    navClose && navClose.addEventListener('click', closeMobileMenu);

    document.querySelectorAll('.nav__link').forEach((link) => {
        link.addEventListener('click', closeMobileMenu);
    });

    // Filtros do Catálogo
    filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => setFilter(btn.dataset.filter));
    });

    // Links rápidos da Faixa Amarela e Footer que filtram o catálogo
    document.querySelectorAll('[data-quick-filter]').forEach((link) => {
        link.addEventListener('click', () => {
            setFilter(link.dataset.quickFilter);
        });
    });

    // Botão que pré-seleciona categoria no formulário
    document.querySelectorAll('[data-select-category]').forEach((btn) => {
        btn.addEventListener('click', () => {
            if (clientCategorySelect) {
                clientCategorySelect.value = btn.dataset.selectCategory;
            }
        });
    });

    // Delegação no Catálogo (abrir Lightbox ou adicionar ao Orçamento)
    catalogGrid && catalogGrid.addEventListener('click', (e) => {
        const toggleBtn = e.target.closest('[data-toggle-quote]');
        if (toggleBtn) {
            toggleCatalogQuoteItem(toggleBtn.dataset.toggleQuote);
            return;
        }

        const openTrigger = e.target.closest('[data-open-product]');
        if (openTrigger) {
            openProductModal(openTrigger.dataset.openProduct);
        }
    });

    catalogGrid && catalogGrid.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            const openTrigger = e.target.closest('[data-open-product]');
            if (openTrigger) {
                e.preventDefault();
                openProductModal(openTrigger.dataset.openProduct);
            }
        }
    });

    // Botões de Adição Rápida (Serviços e Chips da Lista)
    document.querySelectorAll('[data-add-quick]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const name = btn.dataset.addQuick;
            const cat = btn.dataset.addCat || 'Geral';
            const slug = 'quick-' + name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
            addQuoteItem(slug, name, cat);

            // Se clicou dentro dos cards de serviço, rola suavemente até o orçamento
            if (btn.classList.contains('link-arrow')) {
                const target = document.getElementById('orcamento');
                target && target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Controles de Quantidade na Lista de Orçamento
    quoteItemsList && quoteItemsList.addEventListener('click', (e) => {
        const inc = e.target.closest('[data-qty-inc]');
        if (inc) return changeItemQty(inc.dataset.qtyInc, 1);

        const dec = e.target.closest('[data-qty-dec]');
        if (dec) return changeItemQty(dec.dataset.qtyDec, -1);

        const rem = e.target.closest('[data-qty-rem]');
        if (rem) {
            quoteItems.delete(rem.dataset.qtyRem);
            updateQuoteUI();
            showToast('Item removido da cotação.');
        }
    });

    clearQuoteBtn && clearQuoteBtn.addEventListener('click', () => {
        if (quoteItems.size === 0) return;
        quoteItems.clear();
        updateQuoteUI();
        showToast('Lista de orçamento limpa.');
    });

    // Modal de Produto — Botão Adicionar/Remover
    modalAddQuoteBtn && modalAddQuoteBtn.addEventListener('click', () => {
        if (currentModalProductId) {
            toggleCatalogQuoteItem(currentModalProductId);
        }
    });

    // Fechar Modais
    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const modalEl = document.getElementById(btn.dataset.closeModal);
            closeModal(modalEl);
        });
    });

    [productModal, quoteConfirmModal].forEach((modalEl) => {
        modalEl && modalEl.addEventListener('click', (e) => {
            if (e.target === modalEl) closeModal(modalEl);
        });
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal(productModal);
            closeModal(quoteConfirmModal);
            closeMobileMenu();
        }
    });

    // Máscara de Telefone
    clientPhoneInput && clientPhoneInput.addEventListener('input', (e) => {
        e.target.value = formatPhoneMask(e.target.value);
    });

    // Envio do Formulário de Orçamento
    quoteForm && quoteForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = (clientNameInput.value || '').trim();
        const phone = (clientPhoneInput.value || '').trim();
        const category = clientCategorySelect ? clientCategorySelect.value : 'Geral';
        const deliveryEl = quoteForm.querySelector('input[name="delivery"]:checked');
        const delivery = deliveryEl ? deliveryEl.value : 'Entrega no endereço da obra';
        const notes = (clientNotesInput.value || '').trim();

        if (!name) {
            showToast('Informe seu nome para gerar o orçamento.');
            clientNameInput.focus();
            return;
        }

        if (phone.replace(/\D/g, '').length < 8) {
            showToast('Informe um número de WhatsApp ou telefone válido.');
            clientPhoneInput.focus();
            return;
        }

        lastGeneratedQuoteText = buildQuoteSummaryText({ name, phone, category, delivery, notes });
        if (quotePreviewText) {
            quotePreviewText.textContent = lastGeneratedQuoteText;
        }
        openModal(quoteConfirmModal);
    });

    confirmSendWa && confirmSendWa.addEventListener('click', () => {
        openWhatsAppWithText(lastGeneratedQuoteText);
    });

    confirmCopyText && confirmCopyText.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(lastGeneratedQuoteText);
            showToast('Resumo do orçamento copiado!');
        } catch {
            showToast('Selecione o texto acima para copiar.');
        }
    });

    // Botões de WhatsApp Direto & Copiar Endereço
    const openDirectWaBtn = document.getElementById('open-direct-wa');
    const floatingWaBtn = document.getElementById('floating-wa-btn');
    const copyAddressBtn = document.getElementById('copy-address-btn');

    function handleDirectWhatsApp() {
        const itemsArray = Array.from(quoteItems.values());
        if (itemsArray.length > 0) {
            const list = itemsArray.map((item, idx) => `${idx + 1}. ${item.name} (Qtd: ${item.qty})`).join('\n');
            openWhatsAppWithText(`Olá! Gostaria de um orçamento para os seguintes itens:\n\n${list}`);
        } else {
            openWhatsAppWithText('Olá! Vim pela página da Viga Forte Madeiras e gostaria de solicitar um orçamento.');
        }
    }

    openDirectWaBtn && openDirectWaBtn.addEventListener('click', handleDirectWhatsApp);
    floatingWaBtn && floatingWaBtn.addEventListener('click', handleDirectWhatsApp);

    copyAddressBtn && copyAddressBtn.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(DEMO_ADDRESS_TEXT);
            showToast('Endereço copiado para a área de transferência!');
        } catch {
            showToast(DEMO_ADDRESS_TEXT);
        }
    });

    // Animação Reveal no Scroll
    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        revealEls.forEach((el) => observer.observe(el));
    } else {
        revealEls.forEach((el) => el.classList.add('is-visible'));
    }

    // Inicialização
    updateQuoteUI();
})();
