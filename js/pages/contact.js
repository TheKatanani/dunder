import { Header } from "../ui/header.js";

export function render() {
    const wrap = document.createElement("div");
    wrap.className = "page";

    wrap.appendChild(Header({ active: "/contact" }));

    const main = document.createElement("main");
    main.className = "content content-contact";

    main.innerHTML = `
    <section class="contact-split">
      <div class="contact-left">
        <h2>Don’t be a stranger</h2>

        <div class="contact-lines">
          <div>contact@dunderstudios.com</div>
          <div>+467333708100</div>
          <br />
          <div>Olivecronas väg 8</div>
          <div>113 61 Stockholm</div>
          <div>Sweden</div>
        </div>
      </div>

      <div class="contact-right">
        <img src="/assets/contact/contact.jpg" alt="" loading="lazy" decoding="async" />
      </div>
    </section>
  `;

    wrap.appendChild(main);
    return wrap;
}
