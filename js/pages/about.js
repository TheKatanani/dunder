import { Header } from "../ui/header.js";

export function render() {
    const wrap = document.createElement("div");
    wrap.className = "page";

    wrap.appendChild(Header({ active: "/about" }));

    const main = document.createElement("main");
    main.className = "content content-about";

    main.innerHTML = `
    <section class="about-grid">
      <div class="about-left">
        <h2>Based in Stockholm, we are a creative production and post-production house built on dedication, collaboration and care.</h2>

        <p>We are a full-scale production partner for brands who value impactful imagery. From concept to final delivery, we support our clients with every step of visual content creation. Our team delivers high-quality photography, retouching and digital assistance — either as an independent unit or working seamlessly alongside your in-house team.</p>

        <p>Beyond e-commerce production and streamlined end-to-end packshot workflows, we create premium creative imagery tailored for campaigns, branding and editorial. We also offer film and post-production coordination, as well as flexible studio rental solutions designed to fit productions of all sizes.</p>
      </div>

      <aside class="about-right">
        <div class="caps">SOME OF OUR CLIENTS:</div>
        <ul class="clients">
          <li>Björn Borg</li>
          <li>Polarn O. Pyret</li>
          <li>Singular Society</li>
          <li>Main Rose</li>
          <li>Sophia Bernadotte</li>
          <li>Eytys</li>
          <li>Röhnisch Sportswear</li>
          <li>Gustavsberg Porslin</li>
          <li>Astrid Wild</li>
          <li>Daily Sports</li>
          <li>Blugiallo</li>
          <li>Paula Beachwear</li>
          <li>Hope</li>
          <li>True Religion</li>
        </ul>
      </aside>
    </section>
  `;

    wrap.appendChild(main);
    return wrap;
}
