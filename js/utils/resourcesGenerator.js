
import { resources } from "../data/resources.js";

export function resourcesGenerator() {

    // 1. Seleccionar los elementos del DOM
    const tabs = document.getElementById("resources-tabs");
    const content = document.getElementById("resources-content");

    // 2. Comprobar que estamos en la página de recursos
    if (!tabs || !content) return;

    // 3. Limpiar los contenedores
    tabs.innerHTML = "";
    content.innerHTML = "";

    // 4. Generar pestañas y paneles
    resources.forEach((resource, index) => {

        const button = document.createElement("button");

        button.textContent = resource.category;
        button.classList.add("tab");
        button.type = "button";
        button.id = `tab-${index}`;
        button.setAttribute("role", "tab");
        button.setAttribute("aria-controls", `panel-${index}`);

        tabs.appendChild(button);

        // Crear el panel de contenido
        const panel = document.createElement("section");

        panel.classList.add("tab-panel");
        panel.id = `panel-${index}`;
        panel.setAttribute("role", "tabpanel");
        panel.setAttribute("aria-labelledby", button.id);

        const title = document.createElement("h2");

        title.textContent = resource.category;

        panel.appendChild(title);

        // Generar los recursos de cada categoría
        resource.items.forEach(item => {

            const article = document.createElement("article");
            article.classList.add("resource-card");

            const link = document.createElement("a");

            link.textContent = item.title;
            link.href = item.url;
            link.target = "_blank";
            link.rel = "noopener noreferrer";

            const description = document.createElement("p");

            description.textContent = item.note;

            article.appendChild(link);
            article.appendChild(description);

            panel.appendChild(article);

        });

        content.appendChild(panel);

        // Activar la primera pestaña por defecto
        button.classList.toggle("active", index === 0);
        button.setAttribute("aria-selected", String(index === 0));
        panel.classList.toggle("active", index === 0);
        panel.hidden = index !== 0;

        // Evento para cambiar de pestaña
        button.addEventListener("click", () => {

            tabs.querySelectorAll(".tab").forEach(tab => {
                tab.classList.remove("active");
                tab.setAttribute("aria-selected", "false");
            });

            content.querySelectorAll(".tab-panel").forEach(p => {
                p.classList.remove("active");
                p.hidden = true;
            });

            button.classList.add("active");
            button.setAttribute("aria-selected", "true");
            panel.classList.add("active");
            panel.hidden = false;

        });

    });



// Navegación accesible mediante teclado

tabs.addEventListener("keydown", (event) => {

    const buttons = [...tabs.querySelectorAll(".tab")];

    const currentIndex = buttons.indexOf(document.activeElement);

    if (currentIndex === -1) return;

    let nextIndex = currentIndex;

    switch (event.key) {

        case "ArrowRight":
            nextIndex = (currentIndex + 1) % buttons.length;
            break;

        case "ArrowLeft":
            nextIndex =
                (currentIndex - 1 + buttons.length)
                % buttons.length;
            break;

        case "Home":
            nextIndex = 0;
            break;

        case "End":
            nextIndex = buttons.length - 1;
            break;

        default:
            return;
    }

    event.preventDefault();

    buttons[nextIndex].focus();
    buttons[nextIndex].click();

});
}