/* Patrick de Tráglia · Landing */
(() => {
  // ====== CONFIG ======
  // Coloque o número do WhatsApp (só dígitos, com DDI 55 + DDD). Ex.: "5511999999999".
  // Enquanto estiver vazio, os botões abrem o Direct do Instagram.
  const WHATSAPP = "5511934246002";
  const MSG = "Olá, Patrick! Vim pelo site e quero saber mais sobre a consultoria.";
  const INSTAGRAM_DM = "https://ig.me/m/oseupersonalbr";

  const root = document.documentElement;
  root.classList.add("js");

  // Links de contato
  const href = WHATSAPP
    ? `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(MSG)}`
    : INSTAGRAM_DM;
  document.querySelectorAll(".js-wa").forEach((a) => {
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener";
  });

  // Ano no rodapé
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  // Entrada da hero: espera a foto principal carregar (máx. 600ms) para não "pipocar"
  const hero = document.querySelector(".hero");
  const heroImg = document.querySelector(".hero__media img");
  let started = false;
  const start = () => {
    if (started) return;
    started = true;
    requestAnimationFrame(() => hero.classList.add("is-ready"));
  };
  if (heroImg.complete) start();
  else {
    heroImg.addEventListener("load", start, { once: true });
    heroImg.addEventListener("error", start, { once: true });
    setTimeout(start, 600);
  }

  // Nav com fundo após rolar + botão flutuante
  const nav = document.getElementById("nav");
  const wa = document.querySelector(".wa-float");
  const onScroll = () => {
    const sy = window.scrollY;
    nav.classList.toggle("is-scrolled", sy > 12);
    wa.classList.toggle("is-visible", sy > window.innerHeight * 0.8);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Reveals no scroll (uma vez só)
  const groups = document.querySelectorAll(".reveal-group");
  // Stagger não uniforme: gaps que diminuem (0, 90, 160, 210…)
  const delays = [0, 90, 160, 210, 250, 280];
  groups.forEach((g) =>
    [...g.children].forEach((c, i) => c.style.setProperty("--d", `${delays[Math.min(i, delays.length - 1)]}ms`))
  );

  const targets = document.querySelectorAll(".reveal, .reveal-group, .reveal-clip");
  if (!("IntersectionObserver" in window)) {
    targets.forEach((t) => t.classList.add("is-in"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      });
    },
    { rootMargin: "0px 0px -12% 0px", threshold: 0.12 }
  );
  targets.forEach((t) => io.observe(t));

  // FAQ: só um aberto por vez
  const qas = document.querySelectorAll(".qa");
  qas.forEach((d) =>
    d.addEventListener("toggle", () => {
      if (d.open) qas.forEach((o) => o !== d && (o.open = false));
    })
  );
})();
