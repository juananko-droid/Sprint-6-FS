
// 1. Importar plantillas
import { header, footer } from "./templates/templates.js";

// 2. Importar funcionalidades
import darkMode from "./utils/darkMode.js";
import menu from "./utils/menu.js";
import skillsList from "./utils/skillsList.js";

import { createCheatsheetsList } from "./utils/cheatsheetsList.js";
import { resourcesGenerator } from "./utils/resourcesGenerator.js";

// 3. Insertar header
const headerContainer = document.querySelector("#header");

if (headerContainer) {
    headerContainer.innerHTML = header;
}

// 4. Insertar footer
const footerContainer = document.querySelector("#footer");

if (footerContainer) {
    footerContainer.innerHTML = footer;
}

// 5. Inicializar funcionalidades
menu();
darkMode();
skillsList();
createCheatsheetsList();
resourcesGenerator();
