"use strict";

document.addEventListener("DOMContentLoaded", () => {

    // Mobil dropdown-sökknapp
    const searchButton = document.getElementById("search-button");
    const menuButton = document.getElementById("menu-button");

    const search = document.getElementById("mobile-search-area");
    const menu = document.getElementById("mobile-menu");

    searchButton.addEventListener("click", () => {
        const isOpen = search.classList.toggle("is-active");

        searchButton.setAttribute("aria-expanded", isOpen);

        menu.classList.remove("is-active");
        menuButton.setAttribute("aria-expanded", "false");

         if (isOpen) {
        search.querySelector("input").focus();
        }
    });

    // Ändra Wai-area för mobilmeny
    menuButton.addEventListener("click", () => {
        const isOpen = menu.classList.toggle("is-active");

        menuButton.setAttribute("aria-expanded", isOpen);

        search.classList.remove("is-active");
        searchButton.setAttribute("aria-expanded", "false");

        if (isOpen) {
            menu.querySelector("a").focus();
        }
    });

    // Mobil dropdown-mobilknapp
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            if (menu.classList.contains("is-active")) {
                menu.classList.remove("is-active");
                menuButton.setAttribute("aria-expanded", "false");
                menuButton.focus();
            }

            if (search.classList.contains("is-active")) {
                search.classList.remove("is-active");
                searchButton.setAttribute("aria-expanded", "false");
                searchButton.focus();
            }
        }
    });

});

