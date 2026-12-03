/*
	Framework.js r1 | (c) 2014 - 2018 Plasmmer | https://plasnerd.github.io/Framework.js/LICENSE.md 
*/

if(!window.zeroPage) {
	zeroFrame = new ZeroFrame();
	zeroPage = new ZeroPage(zeroFrame);
}

var body = document.getElementsByTagName("BODY")[0];

/*Show features only for ZeroNet or only for clearnet*/
if (document.location.href.indexOf("wrapper_nonce") > 0) zeronet();
else clearnet();

function clearnet() {
body.innerHTML = '<style>zeronet{display:none}</style>' + body.innerHTML;
}

function zeronet() {
body.innerHTML = '<style>clearnet{display:none}</style>' + body.innerHTML;
}

/*Get hash links working (for endnotes, etc.)*/
var elements = document.querySelectorAll('a[href^="#"]');
for (var i = 0; i < elements.length; i++) {
    var hash = elements[i].hash;
    elements[i].href = window.location.pathname + hash;
}

/*Clones FrameworkJS and opens your own project*/
function clone() {
    return zeroPage.getSiteInfo().then(function(siteInfo){zeroPage.cmd("siteClone", [siteInfo.address])});
}

/*Clones the zite you want. You can use this as model to create your own clonning functions*/
function cloneselect() {
return zeroPage.cmd("siteClone", ["1Fmwk685eaX7GjoQ7JKo3QvywizGfnYRCB"]);
}

/*Detect ZeroNet theme and apply the style according to it*/
zeroFrame.cmd("serverInfo", {}, (server_info) => {
    // Print server_info to the console
    console.log("Server info:", server_info)

    // Retrieve the document body
    const body = document.body
	
    // Check user_settings exists
    if (!server_info.user_settings) {
        // Exit this function if it doesn't
        return
    }

    // Depending on user theme settings, set the theme
    switch(server_info.user_settings.theme) {
    case "light":
        body.innerHTML += ''
        break
    case "dark":
        body.innerHTML += '<link rel="stylesheet" type="text/css" href="css/dark-common.css"><link rel="stylesheet" type="text/css" href="css/dark-custom.css">'
        break
    default:
        console.log("Theming not supported. Please upgrade your ZeroNet version.")
    }
})

/* Plasmmer-style responsive navigation shared by Gamlr pages. */
document.addEventListener("DOMContentLoaded", function () {
    var header = document.querySelector("header");
    if (!header || header.querySelector(".site-nav")) return;

    var logo = header.querySelector("logo");
    var signIn = header.querySelector('a[title*="Login with your Plasmmer account"]');
    var signInHref = signIn ? signIn.getAttribute("href") : "https://accounts.plasmmer.com/login?redirectto=gamlr.github.io";
    var oldNav = header.querySelector("nav");
    if (oldNav) oldNav.remove();
    if (signIn) signIn.remove();

    var navItems = [
        { label: "Press", href: "/press/" },
        { label: "About", href: "/about.html" },
        { label: "Games", href: "/games.html" },
        { label: "Sign-in", href: signInHref, signIn: true }
    ];

    var nav = document.createElement("nav");
    nav.className = "site-nav";
    nav.setAttribute("aria-label", "Main navigation");

    navItems.forEach(function (item) {
        var link = document.createElement("a");
        link.href = item.href;
        link.textContent = item.label;
        link.className = "desktop-nav" + (item.signIn ? " sign-in-link" : "");
        if (item.signIn) {
            link.title = "Login with your Plasmmer account";
            link.innerHTML = '<span class="original-sign-in-mark" aria-hidden="true"></span> Sign-in';
        }
        nav.appendChild(link);
    });

    var toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "mobile-menu-toggle";
    toggle.setAttribute("aria-label", "Open navigation menu");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-controls", "mobile-menu");
    toggle.innerHTML = '<img src="/icon.svg" alt="" class="menu-brand-icon"><span class="hamburger-glyph" aria-hidden="true"><i></i><i></i><i></i></span>';

    var menu = document.createElement("div");
    menu.className = "mobile-menu";
    menu.id = "mobile-menu";
    navItems.forEach(function (item) {
        var link = document.createElement("a");
        link.href = item.href;
        link.textContent = item.label;
        menu.appendChild(link);
    });

    toggle.addEventListener("click", function () {
        var isOpen = menu.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(isOpen));
        toggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
        toggle.querySelector(".hamburger-glyph").classList.toggle("is-open", isOpen);
    });

    nav.appendChild(toggle);
    nav.appendChild(menu);
    header.appendChild(nav);
});
