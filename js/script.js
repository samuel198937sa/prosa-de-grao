document.addEventListener("DOMContentLoaded", () => {
    /* ------------------------------------------------------
       1. Fechar o menu mobile ao clicar em um link
    ------------------------------------------------------ */
    const navToggle = document.getElementById("nav-toggle");
    const navLinks = document.querySelectorAll(".navbar a");

    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            if (navToggle) navToggle.checked = false;
        });
    });

    /* ------------------------------------------------------
       2. Destacar o link ativo do menu conforme a rolagem
    ------------------------------------------------------ */
    const sections = document.querySelectorAll("section[id]");

    const highlightActiveLink = () => {
        let currentId = "";
        const offset = 100; // compensa a altura do header fixo

        sections.forEach((section) => {
            const top = section.offsetTop - offset;
            const bottom = top + section.offsetHeight;
            if (window.scrollY >= top && window.scrollY < bottom) {
                currentId = section.getAttribute("id");
            }
        });

        navLinks.forEach((link) => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${currentId}`) {
                link.classList.add("active");
            }
        });
    };

    window.addEventListener("scroll", highlightActiveLink);
    highlightActiveLink();

    /* ------------------------------------------------------
       3. Carrinho: incrementa o contador ao clicar em "Adicionar"
    ------------------------------------------------------ */
    const cartCountEl = document.getElementById("cart-count");
    const addButtons = document.querySelectorAll(".menu .box .btn");
    let cartCount = 0;

    addButtons.forEach((button) => {
        button.addEventListener("click", (event) => {
            event.preventDefault();
            cartCount++;
            cartCountEl.textContent = cartCount;

            const box = button.closest(".box");
            const itemName = box.querySelector("h3")?.textContent ?? "Item";
            button.textContent = "Adicionado!";
            setTimeout(() => {
                button.textContent = "Adicionar";
            }, 900);
            console.log(`${itemName} adicionado ao carrinho.`);
        });
    });

    /* ------------------------------------------------------
       4. Busca: expande o campo e filtra os itens do menu
    ------------------------------------------------------ */
    const searchToggle = document.getElementById("search-toggle");
    const searchInput = document.getElementById("search-input");
    const menuBoxes = document.querySelectorAll(".menu .box");

    if (searchToggle && searchInput) {
        searchToggle.addEventListener("click", () => {
            searchInput.classList.toggle("open");
            if (searchInput.classList.contains("open")) {
                searchInput.focus();
            } else {
                searchInput.value = "";
                filterMenu("");
            }
        });

        searchInput.addEventListener("input", (event) => {
            filterMenu(event.target.value);
        });
    }

    function filterMenu(query) {
        const term = query.trim().toLowerCase();
        menuBoxes.forEach((box) => {
            const name = box.querySelector("h3")?.textContent.toLowerCase() ?? "";
            const desc = box.querySelector(".desc")?.textContent.toLowerCase() ?? "";
            const matches = name.includes(term) || desc.includes(term);
            box.classList.toggle("no-match", term !== "" && !matches);
        });
    }
});
