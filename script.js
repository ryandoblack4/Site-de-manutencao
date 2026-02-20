document.addEventListener("DOMContentLoaded", function () {

    const links = document.querySelectorAll("nav a[data-section]");
    const sections = document.querySelectorAll(".page-section");

    function showSection(id) {
        sections.forEach(section => {
            section.style.display = "none";
        });

        const activeSection = document.getElementById(id);
        if (activeSection) {
            activeSection.style.display = "block";
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        }
    }

    links.forEach(link => {
        link.addEventListener("click", function (e) {
            e.preventDefault();
            const sectionId = this.getAttribute("data-section");
            showSection(sectionId);
        });
    });

    showSection("inicio");

    // MENU HAMBURGER MOBILE
    const mobileMenu = document.getElementById("mobile-menu");
    const navMenu = document.querySelector(".nav-menu");

    if (mobileMenu && navMenu) {
        mobileMenu.addEventListener("click", function () {
            navMenu.classList.toggle("active");
        });
    }

    // FECHAR MENU CLICANDO FORA
    document.addEventListener("click", function (event) {
        const isClickInsideMenu = navMenu.contains(event.target);
        const isClickOnButton = mobileMenu.contains(event.target);

        if (!isClickInsideMenu && !isClickOnButton) {
            navMenu.classList.remove("active");
        }
    });

    // ===== ANIMAÇÃO AO ROLAR =====
    const elementosAnimar = document.querySelectorAll(".animar");

    function animarScroll() {
        const alturaTela = window.innerHeight;

        elementosAnimar.forEach(elemento => {
            const posicao = elemento.getBoundingClientRect().top;

            if (posicao < alturaTela - 100) {
                elemento.classList.add("ativo");
            }
        });
    }

    window.addEventListener("scroll", animarScroll);
    animarScroll();

});

// 👇 FICA FORA DO DOMContentLoaded
function toggleOrcamento(id) {
    const elemento = document.getElementById(id);
    if (elemento) {
        elemento.classList.toggle("ativo");
    }
}