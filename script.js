const BASE_URL =
    "https://kotaromashiko.github.io/blog-design";

async function loadComponent(id, path) {
    const element = document.getElementById(id);

    if (!element) return false;

    try {
        const response = await fetch(`${BASE_URL}/${path}`);

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        element.innerHTML = await response.text();

        return true;

    } catch (error) {
        console.error("Component load failed:", error);
        return false;
    }
}

async function init() {
    await loadComponent(
        "custom-header",
        "components/header.html"
    );

    const path = location.pathname.replace(/\/+$/, "");

    // ホーム
    if (path === "") {
        const loaded = await loadComponent(
            "custom-home",
            "components/home.html"
        );

        if (loaded) {
            document.getElementById("custom-home").hidden = false;
        }
    }

    // プロフィール
    if (path === "/about") {
        await loadComponent(
            "main-inner",
            "components/profile.html"
        );
    }

    await loadComponent(
        "custom-footer",
        "components/footer.html"
    );
}

init();