import loadHome from "./home.js";
import loadMenu from "./menu.js";
import loadAbout from "./about.js";
import "./styles.css";

const content = document.querySelector("#content");
const homeBtn = document.querySelector("#home-btn");
const menuBtn = document.querySelector("#menu-btn");
const aboutBtn = document.querySelector("#about-btn");
const yearSpan = document.querySelector("#year");
yearSpan.textContent = new Date().getFullYear();

function clearContent(){
    content.textContent = "";
}

homeBtn.addEventListener("click", () => {
    clearContent();
    loadHome();
});

menuBtn.addEventListener("click", () => {
    clearContent();
    loadMenu();
});

aboutBtn.addEventListener("click", () => {
    clearContent();
    loadAbout();
});

loadHome();