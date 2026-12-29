async function init() {
    await loadComponent(
        "custom-header",
        "components/header.html"
    );

    if (location.pathname === "/") {
        await loadComponent(
            "custom-home",
            "components/home.html"
        );

        const home = document.getElementById("custom-home");

        if (home && home.children.length > 0) {
            home.hidden = false;
        }
    }

    await loadComponent(
        "custom-footer",
        "components/footer.html"
    );
}

init();