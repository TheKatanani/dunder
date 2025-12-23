export function Header({ active = "/" } = {}) {
  const el = document.createElement("header");
  el.className = "site-header";

  el.innerHTML = `
    <a class="logo" href="/" data-link aria-label="Home">
      <img src="/assets/logo.svg" alt="dunder" />
    </a>

    <nav class="nav">
      <a class="nav-link ${active === "/about" ? "is-active" : ""}" href="/about" data-link>ABOUT</a>
      <a class="nav-link ${active === "/contact" ? "is-active" : ""}" href="/contact" data-link>CONTACT</a>
      <a class="nav-ig" href="https://www.instagram.com/dunder.studios/" target="_blank" rel="noreferrer" aria-label="Instagram">
        <img src="/assets/icons/ig.svg" alt="" />
      </a>
    </nav>
  `;
  return el;
}
