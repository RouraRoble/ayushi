const pilot = document.getElementById("pilot-toggle");
if (pilot && !pilot.closest(".pilot-controls")) {
    const controls = document.createElement("div");
    controls.className = "pilot-controls";
    pilot.replaceWith(controls);
    controls.append(pilot);
}
const gps = document.getElementById("center-flight");
if (gps && !gps.textContent.trim()) gps.append(" Centrar");
document.querySelector('meta[name="description"]').content = "Un viaje de cumplea\u00f1os para Ayushi. Despega de Barcelona y encuentra sus cinco cartas.";
const css = document.querySelector('link[rel="stylesheet"][href*="assets/index-"]');
if (css) css.href = new URL("./index-B3jwERcp.css", import.meta.url).href;
import("./index-QU7YkbdF.js");
