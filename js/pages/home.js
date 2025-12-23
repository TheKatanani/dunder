import { Header } from "../ui/header.js";
import { SLIDES } from "../data/slides.js";
import { createSlideshow } from "../slideshow/slideshow.js";

let api;

export function render() {
    const wrap = document.createElement("div");
    wrap.className = "page page-home";

    wrap.appendChild(Header({ active: "/" }));

    const main = document.createElement("main");
    main.className = "home-main";

    main.innerHTML = `
    <section class="slideshow" id="slideshow">
      <div class="slideshow-stage" data-stage></div>
      <div class="slideshow-overlay" data-overlay></div>
    </section>
  `;

    wrap.appendChild(main);
    return wrap;
}

export function mount() {
    api = createSlideshow({ slides: SLIDES });
    api.mount(document.getElementById("slideshow"));
}

export function unmount() {
    api?.destroy?.();
}
