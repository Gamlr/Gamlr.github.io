/* Gamlr responsive navigation, using the same static structure as Plasmmer.github.io. */
document.addEventListener("DOMContentLoaded", function () {
    var toggle = document.querySelector(".mobile-menu-toggle");
    var menu = document.getElementById("mobile-menu");
    if (!toggle || !menu) return;

    function setMenuOpen(open) {
        menu.classList.toggle("open", open);
        toggle.setAttribute("aria-expanded", String(open));
        toggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
        var glyph = toggle.querySelector(".hamburger-glyph");
        if (glyph) glyph.classList.toggle("is-open", open);
    }

    toggle.addEventListener("click", function () {
        setMenuOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    menu.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () { setMenuOpen(false); });
    });

    document.addEventListener("click", function (event) {
        if (!menu.contains(event.target) && !toggle.contains(event.target)) setMenuOpen(false);
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") setMenuOpen(false);
    });
});
