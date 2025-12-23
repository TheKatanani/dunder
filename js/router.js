export function initRouter({ mountId, routes }) {
    const mount = document.getElementById(mountId);

    async function render(path) {
        const loader = routes[path] || routes["/"];
        const mod = await loader();
        mount.innerHTML = "";
        mount.appendChild(mod.render());
        mod.mount?.();
    }

    function go(path) {
        if (window.location.pathname === path) return;
        history.pushState({}, "", path);
        render(path);
        window.scrollTo(0, 0);
    }

    // Intercept internal links
    document.addEventListener("click", (e) => {
        const a = e.target.closest("a[data-link]");
        if (!a) return;
        e.preventDefault();
        go(a.getAttribute("href"));
    });

    window.addEventListener("popstate", () => render(window.location.pathname));

    // initial
    render(window.location.pathname);

    // expose for modules
    window.__routerGo = go;
}
