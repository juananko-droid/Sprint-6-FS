
export default function darkMode() {

    const button = document.querySelector("#dark-mode-button");
    const page = document.querySelector("#app");

    if (!button || !page) return;

    // 1. Recuperar el tema guardado
    const savedTheme = localStorage.getItem("theme");

    // 2. Aplicar el tema guardado
    page.classList.toggle(
        "dark-mode",
        savedTheme === "dark"
    );

    updateButton();

    // 3. Cambiar y guardar el tema
    button.addEventListener("click", () => {

        const isDark = page.classList.toggle("dark-mode");

        localStorage.setItem(
            "theme",
            isDark ? "dark" : "light"
        );

        updateButton();

    });

    // 4. Actualizar el botón y su accesibilidad
    function updateButton() {

        const isDark = page.classList.contains("dark-mode");

        button.textContent = isDark ? "🌙" : "☀️";

        button.setAttribute(
            "aria-label",
            "Modo oscuro"
        );

        button.setAttribute(
            "aria-pressed",
            String(isDark)
        );

    }

}
