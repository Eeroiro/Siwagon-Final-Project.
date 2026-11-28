document.addEventListener("DOMContentLoaded", function () {

    const header = document.querySelector("header");
    const nav = document.querySelector("nav");

    if (header && nav) {

        const menuButton = document.createElement("button");

        menuButton.className = "menu-toggle";
        menuButton.textContent = "☰ Menu";
        menuButton.setAttribute("aria-expanded", "false");

        header.insertBefore(menuButton, nav);
        
        menuButton.addEventListener("click", function () {

            nav.classList.toggle("menu-open");

            const opened = nav.classList.contains("menu-open");

            menuButton.textContent = opened ? "✕ Close" : "☰ Menu";
            menuButton.setAttribute("aria-expanded", opened);

        });

        nav.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {
                nav.classList.remove("menu-open");
                menuButton.textContent = "☰ Menu";
                menuButton.setAttribute("aria-expanded", "false");
            });

        });

    }

    const currentPage = window.location.pathname.split("/").pop();

    document.querySelectorAll("nav a").forEach(function (link) {

        const linkPage = link.getAttribute("href");

        if (linkPage === currentPage) {
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
        }

    });

    // SCROLL REVEAL ANIMATION
    const content = document.querySelectorAll(
        ".content-box, .notice"
    );

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    observer.unobserve(entry.target);

                }

            });

        }, {
            threshold: 0.08
        });

        content.forEach(function (item) {

            item.classList.add("reveal");
            observer.observe(item);

        });

    }

    // BACK TO TOP BUTTON
    const topButton = document.createElement("button");

    topButton.innerHTML = "↑";
    topButton.className = "back-to-top";
    topButton.setAttribute("aria-label", "Back to top");

    document.body.appendChild(topButton);

    window.addEventListener("scroll", function () {

        if (window.scrollY > 350) {
            topButton.classList.add("show");
        } else {
            topButton.classList.remove("show");
        }

    });

    topButton.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

    // AUTOMATIC FOOTER YEAR
    document.querySelectorAll("footer p").forEach(function (paragraph) {

        paragraph.innerHTML = paragraph.innerHTML.replace(
            "© 2026",
            "© " + new Date().getFullYear()
        );

    });

});
