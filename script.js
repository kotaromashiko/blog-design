const BASE_URL =
    "https://kotaromashiko.github.io/blog-design";

async function loadComponent(id, path) {
    const element = document.getElementById(id);

    if (!element) return;

    try {
        const response = await fetch(
            `${BASE_URL}/${path}`
        );

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        element.innerHTML = await response.text();

    } catch (error) {
        console.error("Component load failed:", error);
    }
}

loadComponent("custom-header", "components/header.html");
loadComponent("custom-footer", "components/footer.html");