const pilot = document.getElementById("pilot-toggle");
if (pilot && !pilot.closest(".pilot-controls")) {
    const controls = document.createElement("div");
    controls.className = "pilot-controls";
    pilot.replaceWith(controls);
    controls.append(pilot);
}
const gps = document.getElementById("center-flight");
if (gps && !gps.textContent.trim()) gps.append(" Centrar");
const atlas = document.getElementById("mail-album");
const mapTitle = document.getElementById("map-title");
const closeMap = document.getElementById("album-close");
if (atlas && mapTitle && closeMap && !atlas.querySelector(".atlas-heading")) {
    const header = document.createElement("header");
    header.className = "atlas-heading";
    mapTitle.replaceWith(header);
    header.append(mapTitle, closeMap);
    closeMap.textContent = "×";
    closeMap.setAttribute("aria-label", "Cerrar el mapa y volver al vuelo");
    closeMap.title = "Volver al vuelo";
    closeMap.autofocus = true;
}
const mapButton = document.getElementById("mailbox");
if (mapButton) {mapButton.title = "Mapa de destinos (M)";mapButton.setAttribute("aria-keyshortcuts", "M");}
const canvas = document.querySelector("canvas.js-canvas");
if (canvas) {canvas.tabIndex = 0;canvas.setAttribute("aria-label","Paisaje del aeródromo. Usa W para acelerar y A y D para girar.");}
document.querySelector('meta[name="description"]').content = "Un viaje de cumplea\u00f1os para Ayushi. Despega de Barcelona y encuentra sus cinco cartas.";
const css = document.querySelector('link[rel="stylesheet"][href*="assets/index-"]');
if (css) css.href = new URL("./index-BBwkuRvL.css", import.meta.url).href;
import("./index-D3t1be-8.js");
