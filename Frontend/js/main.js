console.log("MAIN JS LOADED");

import { loadLoginMap } from "./modules/loginMap.js";
import { loadNetworkScanner } from "./modules/networkScanner.js";
import { loadSafety } from "./modules/safety.js";
import { loadHome } from "./modules/home.js";
import { loadBreach } from "./modules/breach.js";
import { loadFileAnalyzer } from "./modules/file.js";
import { loadDecryptLab } from "./modules/decryptLab.js";

const routes = {
    "#home": loadHome,
    "#file": loadFileAnalyzer,
    "#login-map": loadLoginMap,
    "#network": loadNetworkScanner,
    "#safety": loadSafety,
    "#breach": loadBreach,
    "#decrypt": loadDecryptLab   // 🔥 added
};

function router() {
    const content = document.getElementById("content");
    if (!content) return;

    const hash = window.location.hash || "#home";
    const route = routes[hash];

    route ? route(content) : loadHome(content);

    updateActiveLink();
}

function updateActiveLink() {
    const links = document.querySelectorAll(".sidebar a");
    const currentHash = window.location.hash || "#home";

    links.forEach(link => {
        link.classList.toggle(
            "active",
            link.getAttribute("href") === currentHash
        );
    });
}

function setupUserInfo() {
    const user = localStorage.getItem("username");
    const userNameEl = document.querySelector(".user-name");
    const userInitialEl = document.getElementById("userInitial");

    if (!userNameEl || !userInitialEl) return;

    userNameEl.textContent = user || "Guest";
    userInitialEl.textContent = user ? user.charAt(0).toUpperCase() : "G";
}

function renderDropdown() {
    const dropdown = document.getElementById("userDropdown");
    const user = localStorage.getItem("username");

    if (!dropdown) return;

    dropdown.innerHTML = user
        ? `
            <a href="#">Profile Settings</a>
            <a href="#" id="logoutBtn">Logout</a>
          `
        : `
            <a href="login.html">Login</a>
            <a href="signup.html">Sign Up</a>
          `;
}

function setupUserMenu() {
    const userInfo = document.getElementById("userInfo");
    const dropdown = document.getElementById("userDropdown");

    if (!userInfo || !dropdown) return;

    userInfo.addEventListener("click", (e) => {
        e.stopPropagation();
        dropdown.classList.toggle("show");
    });

    document.addEventListener("click", () => {
        dropdown.classList.remove("show");
    });
}

function setupLogout() {
    document.addEventListener("click", (e) => {
        if (e.target?.id === "logoutBtn") {
            e.preventDefault();
            localStorage.clear();
            window.location.href = "login.html";
        }
    });
}

function handleAdminVisibility() {
    const role = localStorage.getItem("role");
    const adminSection = document.getElementById("adminSection");

    if (!adminSection) return;

    adminSection.style.display = role === "admin" ? "block" : "none";
}

window.addEventListener("DOMContentLoaded", () => {
    if (!window.location.hash) {
        window.location.hash = "#home";
    }

    renderDropdown();
    setupUserInfo();
    setupUserMenu();
    setupLogout();
    handleAdminVisibility();

    router();
});

window.addEventListener("hashchange", router);