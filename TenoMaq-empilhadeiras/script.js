document.addEventListener("DOMContentLoaded", () => {
    // 1. Configuração do número de WhatsApp (alterar para o número real com 55 + DDD)
    const WHATSAPP_NUMBER = "5511999999999";

    // 2. Atualizar ano automático no rodapé
    document.getElementById("currentYear").textContent = new Date().getFullYear();

    // 3. Menu Mobile (Abrir/Fechar ao clicar)
    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    menuToggle.addEventListener("click", () => {
        navMenu.classList.toggle("active");
    });

    // Fechar menu mobile ao clicar em qualquer link
    document.querySelectorAll(".nav-link").forEach((link) => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("active");
        });
    });

    // 4. Filtro de Equipamentos da Frota
    const filterBtns = document.querySelectorAll(".filter-btn");
    const fleetCards = document.querySelectorAll(".fleet-card");

    filterBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            filterBtns.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");

            const category = btn.getAttribute("data-filter");

            fleetCards.forEach((card) => {
                if (category === "todos" || card.getAttribute("data-category") === category) {
                    card.classList.remove("hide");
                } else {
                    card.classList.add("hide");
                }
            });
        });
    });

    // 5. Controle do Modal de Orçamento
    const modal = document.getElementById("orcamentoModal");
    const closeModal = document.getElementById("closeModal");
    const modalServicoInput = document.getElementById("modalServico");

    function openOrcamentoModal(servico = "Orçamento Geral") {
        modalServicoInput.value = servico;
        modal.classList.add("open");
        navMenu.classList.remove("active");
    }

    // Botões que abrem o modal
    document.querySelectorAll("[data-modal='orcamentoModal']").forEach((btn) => {
        btn.addEventListener("click", () => openOrcamentoModal("Orçamento Geral"));
    });

    document.querySelectorAll("[data-service]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const servicoEscolhido = btn.getAttribute("data-service");
            openOrcamentoModal(servicoEscolhido);
        });
    });

    // Fechar modal no X ou clicando fora
    closeModal.addEventListener("click", () => modal.classList.remove("open"));
    modal.addEventListener("click", (e) => {
        if (e.target === modal) modal.classList.remove("open");
    });

    // 6. Envio do Formulário do Modal direto para o WhatsApp
    const modalForm = document.getElementById("modalForm");
    modalForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const nome = document.getElementById("modalNome").value;
        const tel = document.getElementById("modalTel").value;
        const servico = modalServicoInput.value;

        const texto = `Olá, Tenomaq Empilhadeiras! Meu nome é *${nome}* (${tel}). Gostaria de solicitar um orçamento para: *${servico}*.`;
        const url = `https://wa.me{WHATSAPP_NUMBER}?text=${encodeURIComponent(texto)}`;

        window.open(url, "_blank");
        modal.classList.remove("open");
        modalForm.reset();
    });

    // 7. Envio do Formulário de Contato da Página
    const contactForm = document.getElementById("contactForm");
    const formFeedback = document.getElementById("formFeedback");

    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const nome = document.getElementById("nome").value;
        const telefone = document.getElementById("telefone").value;
        const assunto = document.getElementById("assunto").value;
        const mensagem = document.getElementById("mensagem").value;

        formFeedback.textContent = `Obrigado, ${nome}! Redirecionando sua solicitação de "${assunto}" para o atendimento...`;

        const texto = `Olá, Tenomaq! Nome: *${nome}* | Tel: *${telefone}* | Interesse: *${assunto}* | Mensagem: ${mensagem}`;
        const url = `https://wa.me{WHATSAPP_NUMBER}?text=${encodeURIComponent(texto)}`;

        setTimeout(() => {
            window.open(url, "_blank");
            contactForm.reset();
        }, 800);
    });

    // 8. Botões de WhatsApp Direto e Voltar ao Topo
    function abrirWhatsAppDireto() {
        const texto = "Olá, Tenomaq Empilhadeiras! Gostaria de mais informações sobre locação, venda ou manutenção.";
        window.open(`https://wa.me{WHATSAPP_NUMBER}?text=${encodeURIComponent(texto)}`, "_blank");
    }

    document.getElementById("whatsappFloat").addEventListener("click", abrirWhatsAppDireto);
    document.getElementById("whatsappBtn").addEventListener("click", abrirWhatsAppDireto);

    document.getElementById("backToTop").addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
});