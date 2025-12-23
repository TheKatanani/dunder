function isMobile() {
    return window.matchMedia("(max-width: 768px)").matches;
}

function preload(src) {
    const img = new Image();
    img.decoding = "async";
    img.loading = "eager";
    img.src = src;
}

export function createSlideshow({ slides }) {
    let index = 0;
    let root, stage, overlay;
    let animating = false;

    const state = {
        get index() { return index; },
        get canPrev() { return index > 0; },
        get canNext() { return index < slides.length - 1; },
    };

    function getMainImage(group) {
        return group.images.find(i => i.main) || group.images[0];
    }

    function renderGroup(group) {
        const mobile = isMobile();
        const wrap = document.createElement("div");
        wrap.className = `slide ${group.cover ? "is-cover" : ""} type-${group.type}`;

        if (mobile) {
            const img = getMainImage(group);
            wrap.appendChild(renderImg(img.src, "single"));
        } else {
            const grid = document.createElement("div");
            grid.className = `slide-grid cols-${group.type} ${group.cover ? "cover-grid" : ""}`;
            group.images.forEach((img) => grid.appendChild(renderImg(img.src)));
            wrap.appendChild(grid);
        }

        return wrap;
    }

    function renderImg(src, extraClass = "") {
        const box = document.createElement("div");
        box.className = `img-box ${extraClass}`;
        box.innerHTML = `<img src="${src}" alt="" loading="lazy" decoding="async" />`;
        return box;
    }

    function render() {
        stage.innerHTML = "";
        const current = slides[index];
        stage.appendChild(renderGroup(current));

        // preload neighbors for smoothness
        const next = slides[index + 1];
        const prev = slides[index - 1];
        if (next) next.images.forEach(i => preload(i.src));
        if (prev) prev.images.forEach(i => preload(i.src));
    }

    function setCursor(clientX) {
        const rect = root.getBoundingClientRect();
        const x = clientX - rect.left;
        const leftZone = x < rect.width * 0.4;

        root.classList.remove("cursor-prev", "cursor-next", "cursor-disabled");

        if (leftZone) {
            if (state.canPrev) root.classList.add("cursor-prev");
            else root.classList.add("cursor-disabled");
        } else {
            if (state.canNext) root.classList.add("cursor-next");
            else root.classList.add("cursor-disabled");
        }
    }

    async function go(dir) {
        if (animating) return;
        if (dir === -1 && !state.canPrev) return;
        if (dir === 1 && !state.canNext) return;

        animating = true;

        const currentGroup = slides[index];
        const nextIndex = index + dir;
        const nextGroup = slides[nextIndex];

        const currentEl = renderGroup(currentGroup);
        const nextEl = renderGroup(nextGroup);

        // stage for animation (two layers)
        stage.innerHTML = "";
        const track = document.createElement("div");
        track.className = "track";
        track.appendChild(currentEl);
        track.appendChild(nextEl);

        // direction: next slides in from right, prev from left
        track.dataset.dir = dir === 1 ? "next" : "prev";
        stage.appendChild(track);

        // initial positions
        track.classList.add("is-prep");

        // Force reflow
        void track.offsetWidth;

        requestAnimationFrame(() => {
            track.classList.remove("is-prep");
            track.classList.add("is-anim");
        });

        // wait for transition end
        await new Promise((res) => {
            const t = setTimeout(res, 520);
            track.addEventListener("transitionend", () => {
                clearTimeout(t);
                res();
            }, { once: true });
        });

        index = nextIndex;
        render();
        animating = false;
    }

    function onPointerMove(e) {
        // only desktop cursor behavior
        if (isMobile()) return;
        setCursor(e.clientX);
    }

    function onClick(e) {
        const rect = root.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const leftZone = x < rect.width * 0.4;
        if (leftZone) go(-1);
        else go(1);
    }

    function onTouch(e) {
        // mobile: tap left half prev, right half next
        if (!isMobile()) return;
        const touch = e.changedTouches?.[0];
        if (!touch) return;
        const rect = root.getBoundingClientRect();
        const x = touch.clientX - rect.left;
        if (x < rect.width * 0.5) go(-1);
        else go(1);
    }

    function onResize() {
        render();
    }

    function mount(el) {
        root = el;
        stage = root.querySelector("[data-stage]");
        overlay = root.querySelector("[data-overlay]");

        render();

        root.addEventListener("mousemove", onPointerMove);
        root.addEventListener("click", onClick);

        root.addEventListener("touchend", onTouch, { passive: true });
        window.addEventListener("resize", onResize);
    }

    function destroy() {
        root?.removeEventListener("mousemove", onPointerMove);
        root?.removeEventListener("click", onClick);
        root?.removeEventListener("touchend", onTouch);
        window.removeEventListener("resize", onResize);
    }

    return { mount, destroy };
}
