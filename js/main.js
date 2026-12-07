/* =========================================================================
   Vitoria Holtz Sulino — animações e interações
   GSAP + ScrollTrigger + Lenis. Dados em js/dados.js.
   ========================================================================= */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduzir = matchMedia("(prefers-reduced-motion: reduce)").matches;
const temHover = matchMedia("(hover: hover) and (pointer: fine)").matches;
const celular = () => innerWidth < 900;
const respirar = () => new Promise((r) => (window.requestIdleCallback ? requestIdleCallback(() => r(), { timeout: 250 }) : setTimeout(r, 16)));
gsap.registerPlugin(ScrollTrigger);
gsap.config({ nullTargetWarn: false });

/* ---------- utilitários ---------- */
function letrasEmMascara(el, texto = el.textContent.trim()) {
  el.setAttribute("aria-label", el.getAttribute("aria-label") || texto);
  el.innerHTML = texto.split(" ").map((p) => `<span class="mask" aria-hidden="true">${[...p].map((c) => `<span class="letra">${c}</span>`).join("")}</span>`).join(" ");
  return $$(".letra", el);
}
function quebrarLinhas(el) {
  const texto = el.dataset.texto || el.textContent.trim();
  el.dataset.texto = texto;
  el.innerHTML = texto.split(/\s+/).map((p) => `<span class="p" style="display:inline">${p}</span>`).join(" ");
  const linhas = []; let topo = null;
  $$(".p", el).forEach((s) => { if (s.offsetTop !== topo) { linhas.push([]); topo = s.offsetTop; } linhas[linhas.length - 1].push(s.textContent); });
  el.innerHTML = linhas.map((l) => `<span class="linha-mask"><span>${l.join(" ")}</span></span>`).join("");
  return $$(".linha-mask > span", el);
}
function traco(el) { el.setAttribute("pathLength", "1"); el.style.strokeDasharray = "1 1"; el.style.strokeDashoffset = "1"; return el; }
function onda(lado, p, curva) { // componentes.md 16.3
  const c = (curva * (1 - p)).toFixed(1) + "px", f = ((1 - p) * 100).toFixed(2) + "%";
  if (lado === "baixo") return `inset(${f} 0% 0% 0% round 50% 50% 0% 0% / ${c} ${c} 0px 0px)`;
  if (lado === "direita") return `inset(0% 0% 0% ${f} round ${c} 0px 0px ${c} / 50% 0% 0% 50%)`;
  return `inset(0% ${f} 0% 0% round 0px ${c} ${c} 0px / 0% 50% 50% 0%)`;
}
const carregarImg = (src) => new Promise((ok) => { const i = new Image(); i.onload = () => (i.decode ? i.decode().catch(() => {}) : Promise.resolve()).then(() => ok(i)); i.onerror = () => ok(null); i.src = src; });

/* =========================================================================
   1. Preencher dados e montar o DOM a partir do dados.js
   ========================================================================= */
function preencherDados() {
  $$("[data-wa]").forEach((a) => { a.href = linkWhats(a.dataset.wa || undefined); });
  $$("[data-oab]").forEach((e) => (e.textContent = OAB));
  $$("[data-atendimento]").forEach((e) => (e.textContent = ATENDIMENTO));
  $$("[data-horario]").forEach((e) => (e.textContent = HORARIO));
  $$("[data-insta]").forEach((a) => { a.href = `https://instagram.com/${INSTAGRAM}`; a.textContent = "@" + INSTAGRAM; });
  $("#insta-btn").href = `https://instagram.com/${INSTAGRAM}`;
  $(".diag-aviso").textContent = AVISO_DIAGNOSTICO;

  if (IMAGENS.vitoria) {
    $(".ab-img").setAttribute("href", "assets/vitoria-abertura.webp");
    $(".ab-ph").remove();
  } else $(".ab-img").remove();

  // Ato 1
  $("#ato-frases").innerHTML = ATO.slice(0, 5).map((f) => `<p class="ato-frase">${f}</p>`).join("");
  $("#ato-passos").innerHTML = ATO.map(() => "<li><i></i></li>").join("");
  $("#ato-etiquetas").innerHTML = PENDENCIAS.map((p, i) => `<li class="ato-etiqueta e${i + 1}">${p}</li>`).join("");
  const casa = $("#casa");
  casa.classList.toggle("casa-sem-foto", !IMAGENS.casa);
  $(".casa-cor", casa).src = CASA(); $(".casa-cinza", casa).src = CASA(); $(".casa-rx", casa).src = iaM("casa-raiox");
  const fim = $("#ato-final"); const palavras = ATO[5].split(" ");
  fim.setAttribute("aria-label", ATO[5]);
  fim.innerHTML = palavras.map((p, i) => {
    const l = `<span class="mask">${[...p].map((c) => `<span class="letra">${c}</span>`).join("")}</span>`;
    return i === palavras.length - 1 ? `<em>${l}</em>` : l;
  }).join(" ");

  // Vitrine (miniaturas)
  $(".vit-thumbs").innerHTML = UNIVERSOS.map((u, i) => `<button class="vit-thumb" aria-label="${u.nome}" data-i="${i}"></button>`).join("");

  // Documentos
  $("#docs-mesa").innerHTML = DOCUMENTOS.map((d, i) => `
    <div class="doc-voo"><div class="doc-gira"><div class="doc-card" tabindex="0" role="button" aria-label="${d.nome}: ${d.texto}">
      <div class="doc-face doc-frente"><div class="doc-foto"><img src="assets/ia/m/${d.img}.webp" alt="" loading="lazy"></div>
        <div class="doc-txt"><span class="doc-num">0${i + 1}</span><h3 class="doc-nome">${d.nome}</h3><span class="doc-onde">${d.onde}</span></div></div>
      <div class="doc-face doc-verso"><div class="doc-verso-topo"><span class="doc-num">0${i + 1}<span class="doc-num-nome"> · ${d.nome.toUpperCase()}</span></span>${i === DOCUMENTOS.length - 1 ? '<span class="doc-selo">REGISTRADO</span>' : ""}</div><p>${d.texto}</p></div>
    </div></div></div>`).join("");

  // Momentos
  $("#hz-trilho").innerHTML = MOMENTOS.map((m, i) => `
    <article class="hz-card" data-n="0${i + 1}"><span class="hz-alerta"></span><img src="${ia(m.float)}" alt="" loading="lazy">
      <div class="hz-txt"><h3>${m.titulo}</h3><p>${m.texto}</p></div></article>`).join("");

  // Raio-X
  const ladoRotulo = (p) => (p.y > 70 ? " rot-cima" : "") + (p.x < 22 ? " rot-esq" : p.x > 78 ? " rot-dir" : ""); // o nome nunca sai da imagem
  $("#rx-pontos").innerHTML = PONTOS_RAIOX.map((p, i) => `<button class="rx-ponto${ladoRotulo(p)}" style="left:${p.x}%;top:${p.y}%" data-i="${i}" aria-label="${p.nome}"><span>${p.nome}</span></button>`).join("");
  $(".rx-base").dataset.src = CASA(); $(".rx-raio").dataset.src = iaM("casa-raiox");
  $(".raiox").classList.toggle("com-foto", IMAGENS.casa);

  // Quem é
  if (IMAGENS.vitoriaQuemE) { const im = $(".qf-img"); im.src = "assets/vitoria-quem-e.webp"; im.hidden = false; $(".qf-ph").remove(); }

  // Conteúdos
  $("#insta-trilho").innerHTML = CONTEUDOS.map((c) => `
    <article class="story" style="background:linear-gradient(170deg, ${c.cor}, #070707 92%)">
      <span class="story-barra"></span>
      <div class="story-topo"><img src="assets/logo-vh-topo.webp" alt="" width="144" height="138">@${INSTAGRAM}</div>
      <div><p class="story-tag">${c.tag}</p><p class="story-frase">${c.frase}</p></div>
      <span class="story-pe">Vitoria Holtz Sulino · Direito Imobiliário</span>
    </article>`).join("");

  // Como funciona
  $("#como-passos").innerHTML = PASSOS.map((p) => `<li><span class="como-n">${p.n}</span><h3>${p.titulo}</h3><p>${p.texto}</p></li>`).join("");
}

/* =========================================================================
   2. Lenis + âncoras
   ========================================================================= */
let lenis = null, rolandoPorCodigo = false;
function iniciarLenis() {
  if (reduzir || typeof Lenis === "undefined") return;
  lenis = new Lenis({ lerp: .075 });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  ScrollTrigger.addEventListener("refresh", () => lenis.resize());
  lenis.stop();
}
function rolarPara(alvo, duracao = 1.6) {
  if (lenis) { lenis.resize(); lenis.scrollTo(alvo, { duration: duracao, force: true }); }
  else scrollTo({ top: typeof alvo === "number" ? alvo : alvo.getBoundingClientRect().top + scrollY, behavior: reduzir ? "auto" : "smooth" });
}
function caixaDoConteudo(sec) {
  // [data-foco] só no computador (lado a lado). No celular as colunas empilham: mirar só num bloco corta o outro
  // (ex.: o texto do "Quem é" deixava a foto cortada embaixo do menu). Lá vale a seção inteira.
  const foco = !celular() && sec.querySelector("[data-foco]");
  if (foco) return foco.getBoundingClientRect();
  let top = Infinity, bottom = -Infinity;
  for (const c of sec.children) {
    const pos = getComputedStyle(c).position; if (pos === "absolute" || pos === "fixed") continue;
    const r = c.getBoundingClientRect(); if (!r.height) continue;
    top = Math.min(top, r.top); bottom = Math.max(bottom, r.bottom);
  }
  return top === Infinity ? null : { top, bottom };
}
function alvoDaSecao(sec) {
  const st = ScrollTrigger.getAll().find((t) => t.vars.id === sec.id + "-pin");
  if (st) return st.vars.alvoFim ? st.end - 2 : st.start + 1; // seção presa: começo (ou fim, se a cena se monta)
  const topo = sec.getBoundingClientRect().top + scrollY;
  const r = caixaDoConteudo(sec); if (!r) return topo;
  const fTopo = r.top + scrollY, fFim = r.bottom + scrollY;
  const menu = $(".topo").offsetHeight;
  const desce = Math.min(fFim + 16 - innerHeight - topo, fTopo - menu - 8 - topo);
  return topo + Math.max(0, desce);
}
// Link do menu: perto (até ~1,3 tela), rola suave. Longe, não mostra o caminho (as cenas presas
// passariam todas na frente): a tela escurece com a logo, pula direto e reaparece já na seção.
let saltando = false;
function saltarPara(alvoFn) {
  const destino = () => (typeof alvoFn === "function" ? alvoFn() : alvoFn);
  const atual = lenis ? lenis.scroll : scrollY;
  if (reduzir || Math.abs(destino() - atual) < innerHeight * 1.3) return rolarPara(destino(), 1.1);
  if (saltando) return; saltando = true;
  const veu = $("#veu") || document.body.appendChild(Object.assign(document.createElement("div"), { id: "veu", className: "veu",
    innerHTML: '<img src="assets/logo-vh-topo.webp" alt="" width="144" height="138">' }));
  veu.setAttribute("aria-hidden", "true");
  rolandoPorCodigo = true;
  gsap.timeline()
    .fromTo(veu, { autoAlpha: 0 }, { autoAlpha: 1, duration: .32, ease: "power2.in" })
    .fromTo($("img", veu), { scale: .9, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: .3, ease: "power2.out" }, .1)
    .add(() => {
      const y = destino();
      if (lenis) { lenis.resize(); lenis.scrollTo(y, { immediate: true, force: true }); } else scrollTo(0, y);
      ScrollTrigger.update();
      // cenas com scrub "correm atrás" da rolagem: termina essa corrida já, escondido, pra não aparecer mexendo
      ScrollTrigger.getAll().forEach((st) => {
        const tw = st.getTween?.(), t = tw && (typeof tw.progress === "function" ? tw : tw.tween);
        if (t && typeof t.progress === "function") t.progress(1);
        else if (st.vars.scrub && st.animation) st.animation.progress(st.progress);
      });
    })
    .to({}, { duration: .12 }) // um respiro pra o navegador desenhar a seção nova antes de revelar
    .to(veu, { autoAlpha: 0, duration: .55, ease: "power2.out", onComplete: () => { saltando = false; rolandoPorCodigo = false; } });
}
document.addEventListener("click", (e) => {
  const a = e.target.closest('a[href^="#"]'); if (!a) return;
  const id = a.getAttribute("href");
  e.preventDefault();
  if (id === "#inicio") return saltarPara(0);
  const sec = $(id); if (!sec) return;
  saltarPara(() => alvoDaSecao(sec));
});

/* =========================================================================
   3. Loader
   ========================================================================= */
// O desenho do loader é CSS puro (no <head>): começa no primeiro quadro, sem esperar o GSAP do CDN.
// Saída: o conteúdo sobe e some junto, e o fundo se dissolve enquanto a abertura já está entrando por baixo.
function sairDoLoader() {
  const l = $("#loader");
  if (reduzir) { l.remove(); return; }
  gsap.set(".ld-txt", { animation: "none", opacity: 1, y: 0 }); // a animação CSS (fill forwards) seguraria opacidade e posição
  gsap.set(".ld-linha", { animation: "none", scaleX: 1 });
  gsap.timeline({ onComplete: () => l.remove() })
    .to(l.children, { y: -16, autoAlpha: 0, duration: .45, ease: "power2.in" })
    .to(l, { autoAlpha: 0, duration: .65, ease: "power2.inOut" }, .2);
}
async function carregar() {
  const fontes = document.fonts ? Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 2500))]) : Promise.resolve();
  const imgs = [...UNIVERSOS.map((u) => u.imagem()), CASA(), iaM("casa-raiox"), ...new Set(UNIVERSOS.flatMap((u) => u.flutuantes).map((f) => (f === "cadeado" ? CADEADO() : ia(f))))];
  const espera = Promise.all(imgs.map(carregarImg));
  const minimo = new Promise((r) => setTimeout(r, reduzir ? 0 : 2100));
  await Promise.all([fontes, Promise.race([espera, new Promise((r) => setTimeout(r, 6000))]), minimo]);
}

/* =========================================================================
   4. Abertura
   ========================================================================= */
function flutuar(el, forca = 1) {
  if (reduzir) return;
  gsap.to(el, { y: "+=" + gsap.utils.random(10, 22) * forca, rotation: "+=" + gsap.utils.random(-7, 7), duration: gsap.utils.random(2.6, 4.4), yoyo: true, repeat: -1, ease: "sine.inOut" });
}
function prepararAbertura() {
  const planta = $$(".planta-linhas > *");
  const letras = $$(".ab-linha").flatMap((l) => letrasEmMascara(l));
  if (reduzir) return null;
  planta.forEach(traco);
  traco($(".ab-contorno"));
  // a casa aparece inteira (sem máscara em linha reta, que parece faixa cortada) e a foto assenta por dentro dela
  gsap.set(".ab-casa", { autoAlpha: 0, y: 24 });
  gsap.set(".ab-foto-in", { autoAlpha: 0, y: 34, scale: 1.08, transformOrigin: "50% 100%" });
  gsap.set(letras, { yPercent: 140 });  // 140: com a máscara de .22em, nenhum pedaço de letra (itálico) aparece antes da hora
  gsap.set([".ab-selo", ".ab-frase", ".ab-botoes"], { y: 20, autoAlpha: 0 });
  gsap.set(".ab-float", { autoAlpha: 0, y: 24 });
  gsap.set(".planta-cotas", { autoAlpha: 0 });

  const tl = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } });
  tl.to(planta, { strokeDashoffset: 0, duration: 2.2, ease: "power1.inOut", stagger: .1 }, 0)
    .to(".planta-cotas", { autoAlpha: .8, duration: 1 }, 1.1)
    .to(".ab-casa", { autoAlpha: 1, y: 0, duration: 1.1, ease: "power2.out" }, 0)
    .to(".ab-foto-in", { autoAlpha: 1, y: 0, scale: 1, duration: 1.6 }, .15)
    .to(".ab-contorno", { strokeDashoffset: 0, duration: 1.1, ease: "power2.inOut" }, .55)
    .to(".ab-selo", { y: 0, autoAlpha: 1, duration: .8 }, .3)
    .to(letras, { yPercent: 0, duration: .9, stagger: .03 }, .4)
    .to(".ab-frase", { y: 0, autoAlpha: 1, duration: .9 }, 1.0)
    .to(".ab-botoes", { y: 0, autoAlpha: 1, duration: .9 }, 1.12)
    .to(".ab-float", { autoAlpha: 1, y: 0, duration: 1.3, ease: "power2.out", stagger: .12, onComplete: () => $$(".ab-float").forEach((f) => flutuar(f)) }, 1.0)
    .add(() => { // a planta continua se desenhando, em loop lento
      gsap.to(planta, { strokeDashoffset: -1, duration: 9, ease: "sine.inOut", stagger: .4, repeat: -1, yoyo: true, repeatDelay: 1.5 });
    }, 3);
  return tl;
}
function montarSaidaAbertura() {
  if (reduzir) return;
  gsap.fromTo(".abertura", { "--sai": 0 }, { "--sai": 1, ease: "none", immediateRender: false,
    scrollTrigger: { id: "inicio-pin", trigger: ".abertura", start: "top top", end: "+=32%", pin: true, scrub: .6 } });
}

/* =========================================================================
   5. Ato 1 — a casa como personagem (preso, scrub)
   ========================================================================= */
function montarAto() {
  const frases = $$(".ato-frase").map((f) => quebrarLinhas(f));
  const passos = $$("#ato-passos i");
  const cena = $("#ato-cena"), casa = $("#casa");
  const lote = traco($(".tp-lote")), real = traco($(".tp-real")), cotas = $$(".tp-cota").map(traco);
  const escudo = traco($(".casa-escudo path"));
  const etiq = $$(".ato-etiqueta");
  const docs = $$(".ato-doc");
  const final = $$("#ato-final .letra");
  const m2 = $(".m2-num"), cont = { v: 240 };
  const scanX = () => casa.offsetWidth;

  gsap.matchMedia().add({ pc: "(min-width: 900px)", cel: "(max-width: 899px)" }, (ctx) => {
    gsap.set(cena, ctx.conditions.pc ? { xPercent: 0, yPercent: -50 } : { xPercent: -50, yPercent: -50 });
  });
  gsap.set(frases.flat(), { yPercent: 105 });
  gsap.set(final, { yPercent: 115 });

  const tl = gsap.timeline({ defaults: { ease: "none" }, paused: reduzir });
  const frase = (i, t) => {
    tl.fromTo(frases[i], { yPercent: 105 }, { yPercent: 0, duration: .3, stagger: .05, ease: "power2.out" }, t);
    tl.fromTo(passos[i], { scaleX: 0 }, { scaleX: 1, duration: .9 }, t);
  };
  const saiFrase = (i, t) => tl.fromTo(frases[i], { yPercent: 0 }, { yPercent: -105, duration: .22, stagger: .03, ease: "power2.in", immediateRender: false }, t);

  // 1. Todo imóvel começa no papel: monta ENQUANTO a seção sobe (antes de prender), pra nunca chegar numa tela vazia
  tl.fromTo(passos[0], { scaleX: 0 }, { scaleX: 1, duration: .9 }, .02)
    .fromTo(".ato-rolar", { autoAlpha: 1 }, { autoAlpha: 0, duration: .25, immediateRender: false }, .55); // a barra de etapas parecia "arraste pro lado"
  if (!reduzir) {
    gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: ".ato", start: "top 80%", end: "top 5%", scrub: 1.2 } })
      .fromTo(frases[0], { yPercent: 105 }, { yPercent: 0, duration: .35, stagger: .05, ease: "power2.out" }, .2)
      .fromTo(lote, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: .6 }, 0)
      .fromTo(cotas, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: .3, stagger: .1 }, .45)
      .fromTo(".tp-txt", { autoAlpha: 0 }, { autoAlpha: 1, duration: .25 }, .6)
      .fromTo(".ato-rolar", { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: .3, ease: "power2.out" }, .65);
  } else gsap.set(".ato-rolar", { display: "none" });
  // 2. Você conquistou
  saiFrase(0, 1); frase(1, 1.12);
  tl.fromTo(".casa-cor", { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: .7, ease: "power2.out" }, 1.05)
    .fromTo(".casa-sombra", { scaleX: .3, autoAlpha: 0 }, { scaleX: 1, autoAlpha: 1, duration: .6 }, 1.1)
    .fromTo([lote, ...cotas, ".tp-txt"], { autoAlpha: 1 }, { autoAlpha: 0, duration: .3, immediateRender: false }, 1.55)
    .fromTo(".af-chaves", { x: -50, y: 40, rotation: -10, autoAlpha: 0 }, { x: 0, y: 0, rotation: 0, autoAlpha: 1, duration: .7, ease: "power2.out" }, 1.3)
    .fromTo(".af-folha", { x: 60, y: -20, rotation: 12, autoAlpha: 0 }, { x: 0, y: 0, rotation: 0, autoAlpha: 1, duration: .7, ease: "power2.out" }, 1.4)
    .fromTo(".af-chaves", { yPercent: 0 }, { yPercent: -60, duration: 4, immediateRender: false }, 1.9)   // camadas em profundidades diferentes
    .fromTo(".af-folha", { yPercent: 0 }, { yPercent: -110, duration: 4, immediateRender: false }, 1.9);
  // 3. A área real é maior: raio-x
  saiFrase(1, 2); frase(2, 2.12);
  tl.fromTo(".casa-rx", { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: .6 }, 2.1)
    .fromTo(".casa-scan", { x: 0, autoAlpha: 0 }, { x: scanX, autoAlpha: 1, duration: .6 }, 2.1)
    .fromTo(".casa-scan", { autoAlpha: 1 }, { autoAlpha: 0, duration: .1, immediateRender: false }, 2.7)
    .fromTo(real, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: .5 }, 2.25)
    .fromTo(".tp-real", { autoAlpha: 0 }, { autoAlpha: 1, duration: .1 }, 2.25)
    .fromTo("#ato-m2", { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: .25 }, 2.3)
    .fromTo(cont, { v: 240 }, { v: 312, duration: .5, onUpdate: () => (m2.textContent = Math.round(cont.v)) }, 2.35);
  // 4. O problema aparece no pior momento
  saiFrase(2, 3); frase(3, 3.12);
  tl.fromTo(".casa-rx", { autoAlpha: 1 }, { autoAlpha: 0, duration: .3, immediateRender: false }, 3.05)
    .fromTo(".casa-cinza", { autoAlpha: 0 }, { autoAlpha: 1, duration: .4 }, 3.1)
    .fromTo("#ato-m2", { autoAlpha: 1 }, { autoAlpha: 0, duration: .2, immediateRender: false }, 3.05)
    .fromTo(".tp-real", { autoAlpha: 1 }, { autoAlpha: .35, duration: .2, immediateRender: false }, 3.1)
    .fromTo("#ato-cadeado", { autoAlpha: 0, y: -16, scale: .92 }, { autoAlpha: 1, y: 0, scale: 1, duration: .35, ease: "power2.out" }, 3.2)
    .fromTo(".cad-arco", { rotation: 0, y: 0 }, { rotation: 28, y: -18, duration: .2 }, 3.25);
  etiq.forEach((e, i) => {
    tl.fromTo(e, { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: .22, ease: "power2.out" }, 3.3 + i * .15)
      .to(e, { keyframes: { x: [0, -4, 4, -2, 0] }, duration: .25 }, 3.4 + i * .15);
  });
  // 5. Regularize
  saiFrase(3, 4); frase(4, 4.12);
  docs.forEach((d, i) => {
    const lado = i - 1;
    tl.fromTo(d, { x: lado * 170 || 0, y: lado === 0 ? -180 : 140, rotation: lado * 22 - 6, scale: 1.12, autoAlpha: 0 },
      { x: 0, y: 0, rotation: lado * 12, scale: 1, autoAlpha: 1, duration: .45, ease: "power2.out" }, 4.05 + i * .1);
  });
  etiq.forEach((e, i) => {
    tl.fromTo(e, { "--risco": 0 }, { "--risco": 1, duration: .14 }, 4.35 + i * .12)
      .fromTo(e, { autoAlpha: 1 }, { autoAlpha: 0, y: -14, duration: .15, immediateRender: false }, 4.62 + i * .1);
  });
  tl.fromTo(".casa-cinza", { autoAlpha: 1 }, { autoAlpha: 0, duration: .35, immediateRender: false }, 4.45)
    .fromTo(".cad-arco", { rotation: 28, y: -18 }, { rotation: 0, y: 0, duration: .22, ease: "power2.inOut", immediateRender: false }, 4.6)
    .fromTo("#ato-cadeado", { scale: 1 }, { scale: 1.15, duration: .08, yoyo: true, repeat: 1, immediateRender: false }, 4.76)
    .fromTo(escudo, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: .5, ease: "power2.inOut" }, 4.5)
    .fromTo(".tp-real", { autoAlpha: .35 }, { autoAlpha: 0, duration: .2, immediateRender: false }, 4.5);
  // 6. Seu imóvel merece proteção (a casa cai na vitrine)
  saiFrase(4, 5);
  tl.fromTo(".ato-esq", { autoAlpha: 1 }, { autoAlpha: 0, duration: .25, immediateRender: false }, 5.02)
    .fromTo(passos[5], { scaleX: 0 }, { scaleX: 1, duration: .9 }, 5)
    .fromTo(final, { yPercent: 115 }, { yPercent: 0, duration: .35, stagger: .018, ease: "power3.out" }, 5.1)
    .fromTo("#ato-cadeado", { autoAlpha: 1 }, { autoAlpha: 0, duration: .2, immediateRender: false }, 5.05)
    .fromTo(cena, { scale: 1, y: 0, autoAlpha: 1 }, { scale: .55, y: () => innerHeight * .32, autoAlpha: .25, duration: .7, ease: "power2.in", immediateRender: false }, 5.15);
  tl.to({}, { duration: .15 }, 5.85);

  if (reduzir) { tl.progress(.835); return; }
  ScrollTrigger.create({
    id: "historia-pin", trigger: ".ato", start: "top top", end: () => "+=" + innerHeight * (celular() ? 4.2 : 5),
    pin: true, scrub: 1.6, animation: tl, invalidateOnRefresh: true, anticipatePin: 1,
  });
  poeira();
}
// poeira dourada leve no Ato 1 (só com a cena à vista)
function poeira() {
  const cv = $(".ato-poeira"), ctx = cv.getContext("2d");
  const dpr = Math.min(1.5, devicePixelRatio || 1);
  let W = 0, H = 0, vivo = false, ult = 0;
  const N = celular() ? 22 : 40;
  const ps = Array.from({ length: N }, () => ({ x: Math.random(), y: Math.random(), r: Math.random() * 1.6 + .4, v: Math.random() * .00025 + .00008, a: Math.random() * .5 + .15, f: Math.random() * 6 }));
  const medir = () => { W = cv.width = cv.offsetWidth * dpr; H = cv.height = cv.offsetHeight * dpr; };
  medir(); addEventListener("resize", medir);
  function desenhar(t) {
    if (!vivo) return;
    requestAnimationFrame(desenhar);
    if (t - ult < 33) return; ult = t;
    ctx.clearRect(0, 0, W, H);
    for (const p of ps) {
      p.y -= p.v * 33; if (p.y < -.02) { p.y = 1.02; p.x = Math.random(); }
      const x = (p.x + Math.sin(t / 2400 + p.f) * .01) * W;
      ctx.globalAlpha = p.a * (.6 + .4 * Math.sin(t / 900 + p.f));
      ctx.fillStyle = "#D9B57A"; ctx.beginPath(); ctx.arc(x, p.y * H, p.r * dpr, 0, 7); ctx.fill();
    }
  }
  new IntersectionObserver(([e]) => { vivo = e.isIntersecting; if (vivo) requestAnimationFrame(desenhar); }).observe(cv);
}

/* =========================================================================
   6. Vitrine de universos (troca com onda)
   ========================================================================= */
const vit = { atual: 0, desejado: 0, animando: false, auto: null, interagiu: false, visivel: false };
const LUGARES = {
  pc: [{ x: 50, y: 15, w: 6.4 }, { x: 88, y: 12, w: 7.2 }, { x: 47, y: 72, w: 7.6 }, { x: 87, y: 74, w: 6 }],
  cel: [{ x: 3, y: 13, w: 17 }, { x: 79, y: 12, w: 16 }, { x: 2, y: 38, w: 13 }, { x: 83, y: 39, w: 12 }],
};
function montarVitrine() {
  const sec = $(".vitrine"), img = $(".vit-img"), bgA = $(".vit-bg-atual"), bgN = $(".vit-bg-novo");
  const camadas = $$(".vit-camada", sec), palavra = $(".vit-palavra"), nome = $(".vit-nome");
  const centralizar = () => gsap.set(".vit-produto", { transformPerspective: 1200, ...(celular() ? { xPercent: -50, yPercent: -50 } : { xPercent: 0, yPercent: -50 }) });
  centralizar(); addEventListener("resize", centralizar);
  const fundo = (u) => `radial-gradient(circle at 68% 48%, ${u.cores.de}, ${u.cores.para} 78%)`;

  function preencher(i) {
    const u = UNIVERSOS[i];
    sec.classList.toggle("tema-claro", u.tema === "claro");
    $(".vit-rotulo").textContent = `0${i + 1} ——— ${u.nome.toUpperCase()}`;
    nome.setAttribute("aria-label", u.nome); letrasEmMascara(nome, u.nome); // o rótulo acompanha o slide (leitor de tela)
    $(".vit-sub").textContent = u.sub;
    $(".vit-desc").textContent = u.desc;
    $(".vit-tags").innerHTML = u.tags.map((t) => `<li>${t}</li>`).join("");
    $(".vit-cta").href = linkWhats(msgArea(u.nome.toLowerCase() === "leilão" ? "imóveis de leilão" : u.nome.toLowerCase()));
    palavra.textContent = u.palavra;
    img.src = u.imagem(); img.alt = u.nome;
    img.style.filter = u.raiox && u.raiox() ? "drop-shadow(0 30px 30px rgba(0,0,0,.35)) brightness(.9)" : "";
    $(".vit-contador b").textContent = "0" + (i + 1);
    $$(".vit-thumb").forEach((t, k) => t.classList.toggle("ativo", k === i));
    camadas.forEach((c) => (c.innerHTML = ""));
    const lug = celular() ? LUGARES.cel : LUGARES.pc;
    u.flutuantes.forEach((f, k) => {
      const l = lug[k % lug.length], el = document.createElement("img");
      el.src = f === "cadeado" ? CADEADO() : ia(f); el.alt = ""; el.decoding = "async";
      el.style.left = l.x + "vw"; el.style.top = l.y + "%"; el.style.width = l.w + "vw";
      camadas[[0, 1, 2, 0][k]].appendChild(el);
    });
    atualizarTopo();
  }

  function entrada(dir) {
    const fl = $$(".vit-camada img", sec);
    const tl = gsap.timeline({ onComplete: () => {
      vit.animando = false; fl.forEach((f, k) => flutuar(f, k === 2 ? 1.4 : 1)); respiracao();
      if (vit.desejado !== vit.atual) irPara(vit.desejado, vit.desejado > vit.atual ? 1 : -1); // a rolagem andou durante a troca
    } });
    tl.fromTo(img, { x: dir * 50 + "vw", rotation: dir * 26, scale: .6, autoAlpha: 0 }, { x: 0, rotation: 0, scale: 1, autoAlpha: 1, duration: .95, ease: "back.out(1.1)" }, 0)
      .fromTo(fl, { x: () => gsap.utils.random(-140, 140), y: () => gsap.utils.random(-120, 120), rotation: () => gsap.utils.random(-20, 20), scale: .6, autoAlpha: 0 },
        { x: 0, y: 0, rotation: 0, scale: 1, autoAlpha: 1, duration: .95, ease: "power2.out", stagger: .07 }, .08)
      .set(".vit-texto > *", { y: 0, autoAlpha: 1 }, 0)
      .fromTo($$(".letra", nome), { yPercent: 115 }, { yPercent: 0, duration: .55, ease: "power3.out", stagger: .03 }, .12)
      .fromTo(".vit-texto > *:not(.vit-nome)", { y: 26, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .45, stagger: .05, ease: "power2.out" }, .22)
      .fromTo(palavra, { xPercent: dir * 22, autoAlpha: 0 }, { xPercent: 0, autoAlpha: .07, duration: .8, ease: "power3.out" }, .05);
    return tl;
  }
  let resp = null;
  function respiracao() { if (reduzir) return; resp?.kill(); resp = gsap.to(img, { scale: 1.03, duration: 3, yoyo: true, repeat: -1, ease: "sine.inOut" }); }

  function irPara(novo, dir = 1) {
    novo = (novo + UNIVERSOS.length) % UNIVERSOS.length;
    if (vit.animando || novo === vit.atual) return;
    vit.animando = true; vit.desejado = novo;
    const u = UNIVERSOS[novo];
    if (reduzir) {
      gsap.to(sec, { autoAlpha: .2, duration: .2, onComplete: () => { bgA.style.background = fundo(u); preencher(novo); vit.atual = novo; gsap.to(sec, { autoAlpha: 1, duration: .25, onComplete: () => (vit.animando = false) }); } });
      return;
    }
    resp?.kill();
    gsap.killTweensOf($$(".vit-camada img", sec));
    bgN.style.background = fundo(u);
    const s = { p: 0 }, curva = () => (celular() ? innerWidth * .4 : Math.min(innerHeight * .28, innerWidth * .22));
    gsap.to(s, { p: 1, duration: 1.15, ease: "power2.inOut", onUpdate: () => (bgN.style.clipPath = onda("baixo", s.p, curva())),
      onComplete: () => { bgA.style.background = bgN.style.background; bgN.style.clipPath = "inset(100% 0 0 0)"; } });
    const saida = gsap.timeline({ onComplete: () => { vit.atual = novo; preencher(novo); entrada(dir); } });
    saida.to(img, { x: -dir * 55 + "vw", rotation: -dir * 26, scale: .6, autoAlpha: 0, duration: .5, ease: "power2.in" }, 0)
      .to($$(".vit-camada img", sec), { x: () => gsap.utils.random(-380, 380), y: () => gsap.utils.random(-380, 380), rotation: () => gsap.utils.random(-90, 90), autoAlpha: 0, duration: .45, ease: "power2.in", stagger: .02 }, 0)
      .to(".vit-texto > *", { y: -26, autoAlpha: 0, duration: .3, stagger: .03, ease: "power2.in" }, 0)
      .to(palavra, { xPercent: -dir * 22, autoAlpha: 0, duration: .4, ease: "power2.in" }, 0);
  }
  // Computador: a vitrine fica presa e os slides passam com a rolagem (cada área ~75% de uma tela).
  // Setas, bolinhas e teclado ROLAM a página até a área (rolagem e slide nunca se desencontram).
  // Celular: sem prender; arrastar, setas e autoplay.
  let stVit = null;
  const N = UNIVERSOS.length, passoVit = () => innerHeight * .75;
  const posDoSlide = (i) => stVit.start + (i + .5) * ((stVit.end - stVit.start) / N);
  function irPorRolagem(i) {
    i = gsap.utils.clamp(0, N - 1, i);
    if (stVit) { rolarPara(posDoSlide(i), .9); return; }
    irPara(i, i > vit.atual ? 1 : -1);
  }
  const proximo = () => (stVit ? irPorRolagem(vit.atual + 1) : irPara(vit.atual + 1, 1));
  const anterior = () => (stVit ? irPorRolagem(vit.atual - 1) : irPara(vit.atual - 1, -1));
  const parar = () => { vit.interagiu = true; clearInterval(vit.auto); vit.auto = null; };
  gsap.matchMedia().add("(min-width: 900px)", () => {
    if (reduzir) return;
    stVit = ScrollTrigger.create({
      id: "areas-pin", trigger: sec, start: "top top", end: () => "+=" + (passoVit() * (N - 1) + innerHeight * .35), pin: true, invalidateOnRefresh: true,
      onUpdate: (st) => {
        const i = Math.min(N - 1, Math.floor(st.progress * N));
        if (i === vit.desejado) return;
        vit.desejado = i;
        if (!vit.animando) irPara(i, i > vit.atual ? 1 : -1);
      },
    });
    return () => { stVit = null; };
  });

  // estado inicial
  bgA.style.background = fundo(UNIVERSOS[0]); bgN.style.clipPath = "inset(100% 0 0 0)";
  preencher(0);
  gsap.set(".vit-palavra", { autoAlpha: .07 });
  if (!reduzir) {
    const tlIn = entrada(1).pause();
    ScrollTrigger.create({ trigger: sec, start: "top 60%", once: true, onEnter: () => tlIn.play() });
    vit.animando = false;
  }

  // gestos
  let x0 = null, y0 = null;
  sec.addEventListener("pointerdown", (e) => { if (e.target.closest("a, button")) return; x0 = e.clientX; y0 = e.clientY; });
  sec.addEventListener("pointerup", (e) => {
    if (x0 === null) return; const dx = e.clientX - x0, dy = e.clientY - y0; x0 = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) { parar(); dx < 0 ? proximo() : anterior(); }
  });
  sec.addEventListener("pointercancel", () => (x0 = null));
  $(".vit-seta.next").addEventListener("click", () => { parar(); proximo(); });
  $(".vit-seta.prev").addEventListener("click", () => { parar(); anterior(); });
  $$(".vit-thumb").forEach((t) => t.addEventListener("click", () => { parar(); const i = +t.dataset.i; stVit ? irPorRolagem(i) : irPara(i, i > vit.atual ? 1 : -1); }));
  addEventListener("keydown", (e) => {
    if (!vit.visivel) return;
    if (e.key === "ArrowRight") { parar(); proximo(); } if (e.key === "ArrowLeft") { parar(); anterior(); }
  });
  let rodaLivre = true;
  sec.addEventListener("wheel", (e) => {
    if (Math.abs(e.deltaX) < 30 || Math.abs(e.deltaX) < Math.abs(e.deltaY) || !rodaLivre) return;
    rodaLivre = false; setTimeout(() => (rodaLivre = true), 900); parar(); e.deltaX > 0 ? proximo() : anterior();
  }, { passive: true });

  // autoplay (6 s), só com a vitrine na tela
  new IntersectionObserver(([e]) => {
    vit.visivel = e.intersectionRatio > .55;
    if (vit.visivel && !vit.interagiu && !vit.auto && !reduzir && !stVit) vit.auto = setInterval(() => { proximo(); vit.desejado = vit.atual; }, 6000); // no computador quem passa é a rolagem
    if (!vit.visivel && vit.auto) { clearInterval(vit.auto); vit.auto = null; }
  }, { threshold: [0, .55, 1] }).observe(sec);

  // profundidade: mouse (computador) e giroscópio (celular)
  if (reduzir) return;
  const alvos = [...camadas, $(".vit-produto"), palavra].map((el) => ({
    prof: el === palavra ? .15 : +(el.dataset.prof ?? .4),
    x: gsap.quickTo(el, "x", { duration: .9, ease: "power3" }), y: gsap.quickTo(el, "y", { duration: .9, ease: "power3" }),
  }));
  const ry = gsap.quickTo(".vit-produto", "rotationY", { duration: .9, ease: "power3" }), rx = gsap.quickTo(".vit-produto", "rotationX", { duration: .9, ease: "power3" });
  const mover = (nx, ny) => { alvos.forEach((a) => { a.x(nx * 46 * a.prof); a.y(ny * 32 * a.prof); }); ry(nx * 12); rx(-ny * 8); };
  if (temHover) sec.addEventListener("pointermove", (e) => mover(e.clientX / innerWidth - .5, e.clientY / innerHeight - .5));
  giroscopio((nx, ny) => vit.visivel && mover(nx, ny));
}
let giroFns = [];
function giroscopio(fn) {
  if (temHover || !("DeviceOrientationEvent" in window)) return;
  giroFns.push(fn);
  if (giroFns.length > 1) return;
  const ligar = () => addEventListener("deviceorientation", (e) => {
    if (e.gamma == null) return;
    const nx = gsap.utils.clamp(-1, 1, e.gamma / 30) * .5, ny = gsap.utils.clamp(-1, 1, (e.beta - 45) / 30) * .5;
    giroFns.forEach((f) => f(nx, ny));
  });
  if (typeof DeviceOrientationEvent.requestPermission === "function") {
    addEventListener("touchend", function pedir() { DeviceOrientationEvent.requestPermission().then((r) => r === "granted" && ligar()).catch(() => {}); removeEventListener("touchend", pedir); }, { once: true });
  } else ligar();
}

/* =========================================================================
   Balança em vídeo: 32 quadros WebP (Kling) baixados UMA vez e usados em 3 seções
   (Documentos, Diagnóstico e CTA). pos: -1 = prato esquerdo (Risco) embaixo · 0 = equilibrada
   · +1 = prato direito (Protegido) embaixo, que é o mesmo vídeo espelhado no canvas.
   ========================================================================= */
const BAL_N = 32;
let _quadrosBal = null;
function quadrosBalanca() {
  if (!_quadrosBal) {
    const pasta = celular() ? "assets/video/balanca/m/" : "assets/video/balanca/";
    const qs = Array.from({ length: BAL_N }, (_, i) => { const im = new Image(); im.src = `${pasta}${String(i).padStart(2, "0")}.webp`; return im; });
    _quadrosBal = Promise.all(qs.map((im) => im.decode())).then(() => qs); // decodifica tudo ANTES de mostrar
  }
  return _quadrosBal;
}
function canvasBalanca(caixa, quadros, classe) {
  const cv = document.createElement("canvas");
  cv.width = quadros[0].naturalWidth; cv.height = quadros[0].naturalHeight; cv.setAttribute("aria-hidden", "true");
  if (classe) cv.className = classe;
  caixa.appendChild(cv);
  const g = cv.getContext("2d");
  let ultimo = "";
  return { cv, desenhar(pos) {
    const i = Math.round(Math.min(1, Math.abs(pos)) * (BAL_N - 1)), esp = pos > 0 && i > 0, chave = i + (esp ? "e" : "");
    if (chave === ultimo) return; // só redesenha quando o quadro muda
    ultimo = chave;
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height);
    if (esp) g.setTransform(-1, 0, 0, 1, cv.width, 0);
    g.drawImage(quadros[i], 0, 0, cv.width, cv.height);
  } };
}

/* =========================================================================
   7. Contrato x Escritura x Matrícula: a balança pesa os três documentos
   Contrato cai no prato do Risco (pende pra esquerda) · Escritura no Protegido (equilibra)
   · Matrícula no Protegido (pende pra direita) · carimbo "REGISTRADO" fecha a cena.
   Computador: presa à rolagem (scrub). Celular: sem prender, toca sozinha quando aparece.
   ========================================================================= */
function montarDocs() {
  const palco = $(".docs-palco"), balCx = $("#docs-bal"), balImg = $(".docs-bal-img"), poster = $(".docs-bal-poster");
  const voos = $$(".doc-voo"), giros = $$(".doc-gira"), cards = $$(".doc-card"), fotos = $$(".doc-foto");
  const nomes = $$(".docs-pratos b"), selo = $(".doc-selo"), carimbo = $(".docs-carimbo"), lema = $(".docs-lema");
  const POS = [0, -1, 0, 1]; // balança antes do 1º documento e depois de cada um
  const PRATO = [{ x: .14, y: .58 }, { x: .83, y: .44 }, { x: .86, y: .58 }]; // onde cada documento pousa (fração da balança, na pose daquele momento)
  const bal = { pos: 0, c: null, pose: "" };
  const desenhar = () => {
    if (bal.c) return bal.c.desenhar(bal.pos);
    const nome = bal.pos < -.3 ? "balanca-risco" : bal.pos > .3 ? "balanca-protegido" : "balanca-equilibrada"; // sem vídeo: as 3 poses em foto
    if (nome !== bal.pose) { bal.pose = nome; poster.src = iaM(nome); }
  };
  const voando = DOCUMENTOS.map((d) => {
    const im = document.createElement("img"); im.className = "docs-voo-foto"; im.alt = ""; im.setAttribute("aria-hidden", "true");
    im.loading = "lazy"; im.src = `assets/ia/m/${d.img}.webp`; palco.appendChild(im); return im;
  });

  // só baixa a balança perto da seção
  const io = new IntersectionObserver((es) => {
    if (!es.some((e) => e.isIntersecting)) return; io.disconnect();
    carimbo.src = ia("float-carimbo");
    desenhar();
    if (reduzir) return;
    quadrosBalanca().then((qs) => { bal.c = canvasBalanca(balImg, qs); balCx.classList.add("com-video"); bal.c.desenhar(bal.pos); }).catch(() => {});
  }, { rootMargin: "900px 0px" });
  io.observe($(".docs"));

  // posições medidas pelo layout (offsetLeft/Top ignoram transform: valem com a cena em qualquer ponto)
  const off = (el) => { let x = 0, y = 0; while (el && el !== palco) { x += el.offsetLeft; y += el.offsetTop; el = el.offsetParent; } return { x, y }; };
  const centro = (el) => { const o = off(el); return { x: o.x + el.offsetWidth / 2, y: o.y + el.offsetHeight / 2 }; };
  let geo;
  const medir = () => {
    const b = off(balImg), bw = balImg.offsetWidth, bh = balImg.offsetHeight;
    geo = { fw: voando[0].offsetWidth, cw: carimbo.offsetWidth, ch: carimbo.offsetWidth * 460 / 402, selo: centro(selo),
      docs: fotos.map(centro), pratos: PRATO.map((p) => ({ x: b.x + bw * p.x, y: b.y + bh * p.y })) };
  };
  medir();
  ScrollTrigger.addEventListener("refreshInit", medir);
  const voar = (k, t) => { // arco da foto do card até o prato
    const a = geo.docs[k], b = geo.pratos[k], h = geo.fw / 2, alto = Math.min(a.y, b.y) - 90;
    const x = a.x + (b.x - a.x) * t, y = (1 - t) * (1 - t) * a.y + 2 * (1 - t) * t * alto + t * t * b.y;
    gsap.set(voando[k], { x: x - h, y: y - h, rotation: t * (k ? 150 : -150), scale: 1 - t * .55, autoAlpha: t > .001 && t < .98 ? 1 : 0 });
  };

  // virar o card à mão (depois que a cena terminou)
  let liberado = false;
  cards.forEach((c, i) => {
    const virar = () => liberado && c.classList.toggle("virado");
    c.addEventListener("click", virar);
    c.addEventListener("keydown", (e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), virar()));
    if (temHover) { // ouvinte no invólucro parado, nunca no card que gira
      voos[i].addEventListener("pointerenter", () => liberado && c.classList.add("virado"));
      voos[i].addEventListener("pointerleave", () => c.classList.remove("virado"));
    }
  });

  function cena(tl, t0) {
    const prox = DOCUMENTOS.map(() => ({ t: 0 }));
    DOCUMENTOS.forEach((d, k) => {
      const s = t0 + k * 2;
      tl.fromTo(voos[k], { y: 26, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .6, ease: "power2.out" }, s)
        .fromTo(fotos[k], { autoAlpha: 1 }, { autoAlpha: .2, duration: .25, ease: "none" }, s + .6)
        .fromTo(prox[k], { t: 0 }, { t: 1, duration: .8, ease: "power1.inOut", immediateRender: false, onUpdate: () => voar(k, prox[k].t) }, s + .6)
        .fromTo(bal, { pos: POS[k] }, { pos: POS[k + 1], duration: .85, ease: "power2.inOut", immediateRender: false, onUpdate: desenhar }, s + 1.35)
        .fromTo(giros[k], { rotationX: 0 }, { rotationX: 180, duration: .75, ease: "power2.inOut" }, s + 1.35)
        .fromTo(nomes[k], { y: 8, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .5, ease: "power2.out" }, s + 1.45);
    });
    // carimbo "REGISTRADO" na matrícula
    const s = t0 + 6.3;
    tl.fromTo(carimbo, { x: () => geo.selo.x - geo.cw / 2, y: () => geo.selo.y - geo.ch - 70, rotation: -16, autoAlpha: 0 },
        { y: () => geo.selo.y - geo.ch * .9, rotation: -6, autoAlpha: 1, duration: .5, ease: "power2.in" }, s)
      .fromTo(selo, { scale: 1.5, rotation: -7, autoAlpha: 0 }, { scale: 1, rotation: -7, autoAlpha: 1, duration: .22, ease: "power2.out" }, s + .48)
      .fromTo(voos[2], { scale: 1 }, { scale: .975, duration: .1, yoyo: true, repeat: 1, ease: "power1.inOut" }, s + .46)
      .fromTo(carimbo, { y: () => geo.selo.y - geo.ch * .9, rotation: -6, autoAlpha: 1 },
        { y: () => geo.selo.y - geo.ch - 90, rotation: -12, autoAlpha: 0, duration: .6, ease: "power2.out", immediateRender: false }, s + .62)
      .fromTo(lema, { y: 14, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .8, ease: "power2.out" }, s + .9);
    return tl;
  }

  if (reduzir) { // sem movimento: a cena já pronta (documentos virados, balança protegida, selo)
    cena(gsap.timeline({ paused: true }), 0).progress(1);
    liberado = true; return;
  }
  // Computador e celular iguais (pedido do Gabriel, 07/12): a cena anda com a rolagem e rolar pra cima desfaz.
  // A balança desce do alto enquanto a seção sobe (fora do trecho preso: a cena nunca chega vazia).
  gsap.fromTo(balCx, { yPercent: -45, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, ease: "power2.out",
    scrollTrigger: { trigger: ".docs", start: "top 85%", end: "top top", scrub: 1.2 } });
  const tl = cena(gsap.timeline({ defaults: { ease: "none" } }), 0);
  tl.fromTo(".docs-dica", { autoAlpha: 0 }, { autoAlpha: 1, duration: .5 }, ">-.3").to({}, { duration: .5 });
  ScrollTrigger.create({ id: "diferenca-pin", alvoFim: true, trigger: ".docs", start: "top top",
    end: () => "+=" + innerHeight * (celular() ? 2.8 : 3.4), pin: true, anticipatePin: 1, scrub: celular() ? 1 : 1.5,
    animation: tl, invalidateOnRefresh: true, onUpdate: (st) => (liberado = st.progress > .97) });
}

/* =========================================================================
   8. O problema aparece no pior momento (horizontal presa)
   ========================================================================= */
function montarHorizontal() {
  const trilho = $("#hz-trilho"), barra = $(".hz-barra i");
  const mm = gsap.matchMedia();
  mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
    const dist = () => Math.max(0, trilho.scrollWidth - innerWidth);
    const passo = 1 / Math.max(1, trilho.children.length - 1);
    const corre = gsap.fromTo(trilho, { x: 0 }, { x: () => -dist(), ease: "none", scrollTrigger: {
      id: "momentos-pin", trigger: ".horizontal", pin: true, scrub: 1.4, start: "top top", end: () => "+=" + dist() * 1.6, invalidateOnRefresh: true,
      snap: { snapTo: passo, duration: { min: .3, max: .8 }, delay: .15, ease: "power2.inOut" },
      onUpdate: (st) => gsap.set(barra, { scaleX: st.progress }),
    } });
    $$(".hz-card", trilho).forEach((c) => {
      gsap.fromTo(c, { y: 34, scale: .97, autoAlpha: .35 }, { y: 0, scale: 1, autoAlpha: 1, ease: "none",
        scrollTrigger: { trigger: c, containerAnimation: corre, start: "left 100%", end: "left 60%", scrub: true } });
      gsap.fromTo($("img", c), { y: 10, rotation: -3 }, { y: -10, rotation: 3, ease: "none",
        scrollTrigger: { trigger: c, containerAnimation: corre, start: "left 100%", end: "right 0%", scrub: true } });
    });
  });
  mm.add("(max-width: 899px)", () => {
    const onScroll = () => gsap.set(barra, { scaleX: trilho.scrollLeft / Math.max(1, trilho.scrollWidth - trilho.clientWidth) });
    trilho.addEventListener("scroll", onScroll, { passive: true });
    gsap.fromTo($$(".hz-card", trilho), { y: 26, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.2, stagger: .12, ease: "power2.out",
      scrollTrigger: { trigger: trilho, start: "top 85%", toggleActions: "play none none reverse" } });
    return () => trilho.removeEventListener("scroll", onScroll);
  });
}

/* =========================================================================
   9. Diagnóstico do seu imóvel (balança)
   ========================================================================= */
const diag = { respostas: {}, objetivo: null, passo: 0, pose: "equilibrada", editando: false };
function montarDiagnostico() {
  const palco = $("#diag-palco"), chips = $("#diag-chips"), balanca = $("#diag-balanca");
  const total = PERGUNTAS.length + 1;
  // Balança em vídeo (Kling) virou 32 quadros WebP com transparência, desenhados num canvas.
  // O quadro mostrado depende do saldo: pende mais quanto maior a diferença; o lado "Protegido" é o vídeo espelhado.
  // Enquanto os quadros não chegam (ou se falharem, ou com movimento reduzido), ficam as 3 poses em foto.
  const vid = { pronto: false, pos: 0, cv: null, c: null };
  let posesCarregadas = false;
  const carregarPoses = () => { if (posesCarregadas) return; posesCarregadas = true; $$(".bal-pose").forEach((im) => (im.src = iaM(im.dataset.bal))); };
  function alvoPos() {
    const { r, p } = pontos(), d = p - r;
    return d === 0 ? 0 : Math.sign(d) * [0, .55, .82, 1][Math.min(3, Math.abs(d))];
  }
  // Parada de propósito (pedido do Gabriel, 07/12): sem respiração, sem balanço de chegada e sem
  // prévia no hover. Ela só se mexe quando uma resposta muda o placar (tween de est.base em trocarPose).
  const est = { base: 0, hover: 0 };
  let tBase = null, tHover = null;
  const desenharBal = () => { if (!vid.c) return; vid.pos = gsap.utils.clamp(-1, 1, est.base); vid.c.desenhar(vid.pos); };
  const viva = () => desenharBal();
  function preverLado() {} // a prévia no hover mexia a balança sem resposta: desligada
  function impacto(resposta) { // o documento cai no prato: faíscas, brilho e o placar pula
    if (reduzir) return;
    const sim = resposta === "Sim", cor = sim ? "#DDBF8C" : "#C25B5B";
    const box = balanca.getBoundingClientRect(), px = (sim ? .82 : .18) * box.width, py = .55 * box.height;
    for (let k = 0; k < 18; k++) {
      const s = document.createElement("i"); s.className = "bal-faisca"; s.style.background = cor; s.style.color = cor; s.style.left = px + "px"; s.style.top = py + "px";
      balanca.appendChild(s);
      const ang = -Math.PI * (.1 + .8 * Math.random()), dist = 40 + Math.random() * 80;
      gsap.fromTo(s, { x: 0, y: 0, scale: 1, autoAlpha: 1 }, { x: Math.cos(ang) * dist, y: Math.sin(ang) * dist + 18, scale: .2, autoAlpha: 0, duration: .7 + Math.random() * .5, ease: "power2.out", onComplete: () => s.remove() });
    }
    gsap.fromTo(sim ? ".bal-brilho-p" : ".bal-brilho-r", { scale: .7 }, { scale: 1.25, duration: .5, yoyo: true, repeat: 1, ease: "power2.out" });
    gsap.fromTo(sim ? "#pt-p" : "#pt-r", { scale: 1.7 }, { scale: 1, duration: .6, ease: "back.out(3)" });
  }
  function carregarVideoBal() {
    quadrosBalanca().then((qs) => { // os mesmos quadros da seção dos documentos (baixados uma vez só)
      const c = canvasBalanca($(".bal-poses"), qs, "bal-video");
      Object.assign(vid, { pronto: true, c, cv: c.cv });
      est.base = alvoPos(); desenharBal();
      balanca.classList.add("com-video");
      viva();
    }).catch(carregarPoses);
  }
  const ioBal = new IntersectionObserver((es) => {
    if (!es.some((e) => e.isIntersecting)) return; ioBal.disconnect();
    $(".bal-pose.ativa").src = iaM("balanca-equilibrada"); // pôster enquanto o vídeo chega
    if (reduzir) carregarPoses(); else carregarVideoBal();
  }, { rootMargin: "900px 0px" });
  ioBal.observe($(".diag"));

  function pontos() {
    let r = 0, p = 0;
    Object.values(diag.respostas).forEach((v) => (v === "Sim" ? p++ : r++));
    return { r, p };
  }
  function trocarPose() {
    const { r, p } = pontos();
    $("#pt-r").textContent = r; $("#pt-p").textContent = p;
    gsap.to(".bal-brilho-r", { opacity: Math.min(1, r * .28), duration: .6 });
    gsap.to(".bal-brilho-p", { opacity: Math.min(1, p * .28), duration: .6 });
    const nova = p === r ? "equilibrada" : r > p ? "risco" : "protegido";
    if (vid.pronto) {
      diag.pose = nova;
      const alvo = alvoPos();
      tHover?.kill(); gsap.to(est, { hover: 0, duration: .5 });
      if (alvo === est.base) { gsap.fromTo(vid.cv, { y: 0 }, { y: 6, duration: .12, yoyo: true, repeat: 1 }); return; }
      tBase?.kill(); // assenta com um quique leve (é resposta a um clique), como prato que recebeu peso
      tBase = gsap.to(est, { base: alvo, duration: 1.5, ease: "elastic.out(1, .6)", onUpdate: desenharBal });
      return;
    }
    carregarPoses();
    if (nova === diag.pose) { gsap.fromTo(".bal-pose.ativa", { y: 0 }, { y: 6, duration: .12, yoyo: true, repeat: 1 }); return; }
    const velha = $(`.bal-pose[data-pose="${diag.pose}"]`), el = $(`.bal-pose[data-pose="${nova}"]`);
    const giro = nova === "risco" ? -4 : nova === "protegido" ? 4 : (diag.pose === "risco" ? 4 : -4);
    diag.pose = nova;
    velha.classList.remove("ativa"); el.classList.add("ativa");
    if (reduzir) { gsap.set(velha, { autoAlpha: 0 }); gsap.set(el, { autoAlpha: 1 }); return; }
    gsap.to(velha, { autoAlpha: 0, rotation: -giro, duration: .25, ease: "power2.in" });
    gsap.fromTo(el, { autoAlpha: 0, rotation: giro, y: -10 }, { autoAlpha: 1, rotation: 0, y: 0, duration: 1.1, ease: "elastic.out(1, .5)" });
  }
  function voarDoc(deEl, resposta, depois) {
    if (reduzir) return depois();
    const de = deEl.getBoundingClientRect(), b = balanca.getBoundingClientRect();
    const prato = resposta === "Sim" ? { x: b.left + b.width * .82, y: b.top + b.height * .55 } : { x: b.left + b.width * .18, y: b.top + b.height * .55 };
    const d = document.createElement("img"); d.src = ia("float-folha"); d.className = "voo-doc"; d.alt = ""; document.body.appendChild(d);
    const x0 = de.left + de.width / 2 - 24, y0 = de.top + de.height / 2 - 22, x1 = prato.x - 24, y1 = prato.y - 22;
    const alto = Math.min(y0, y1) - 120;
    const o = { t: 0 };
    gsap.to(o, { t: 1, duration: .75, ease: "power1.inOut", onUpdate: () => {
      const t = o.t, x = x0 + (x1 - x0) * t, y = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * alto + t * t * y1;
      gsap.set(d, { x, y, rotation: t * 220, scale: 1 - t * .45 });
    }, onComplete: () => { d.remove(); impacto(resposta); depois(); } });
  }
  function desenharChips() {
    const itens = PERGUNTAS.filter((q) => diag.respostas[q.id]).map((q) => {
      const v = diag.respostas[q.id], i = PERGUNTAS.indexOf(q);
      return `<li><button class="diag-chip ${v === "Sim" ? "sim" : "risco"}" data-i="${i}" aria-label="Editar: ${q.curto}, ${v}"><i></i>${q.curto.split(" ")[0]}: ${v}</button></li>`;
    });
    if (diag.objetivo) itens.push(`<li><button class="diag-chip" data-i="${PERGUNTAS.length}">Objetivo: ${OBJETIVOS.find((o) => o.id === diag.objetivo).nome}</button></li>`);
    chips.innerHTML = itens.join("");
    $$(".diag-chip", chips).forEach((c) => c.addEventListener("click", () => irPasso(+c.dataset.i)));
  }
  function progresso() {
    const feitas = Object.keys(diag.respostas).length + (diag.objetivo ? 1 : 0);
    $("#dp-barra").style.scale = `${feitas / total} 1`;
    $("#dp-num").textContent = `${Math.min(diag.passo + 1, total)} / ${total}`;
  }
  function htmlPasso(i) {
    if (i < PERGUNTAS.length) {
      const q = PERGUNTAS[i], atual = diag.respostas[q.id];
      return `<div class="diag-pergunta"><p class="diag-n">PERGUNTA ${i + 1} DE ${total}</p><h3>${q.texto}</h3>
        <div class="diag-opcoes">${RESPOSTAS.map((r) => `<button class="diag-op${atual === r ? " escolhida" : ""}" data-r="${r}">${r}<small>${r === "Sim" ? "PROTEGIDO +1" : "RISCO +1"}</small></button>`).join("")}</div>
        ${i > 0 ? '<button class="diag-voltar" data-voltar>← Voltar</button>' : ""}</div>`;
    }
    if (i === PERGUNTAS.length) {
      return `<div class="diag-pergunta"><p class="diag-n">PERGUNTA ${total} DE ${total}</p><h3>O que você pretende fazer?</h3>
        <div class="diag-opcoes cinco">${OBJETIVOS.map((o) => `<button class="diag-op${diag.objetivo === o.id ? " escolhida" : ""}" data-o="${o.id}">${o.nome}</button>`).join("")}</div>
        <button class="diag-voltar" data-voltar>← Voltar</button></div>`;
    }
    const { r } = pontos(), obj = OBJETIVOS.find((o) => o.id === diag.objetivo);
    const texto = r === 0
      ? "Pelas suas respostas, a documentação parece em ordem. Uma conferência confirma e evita surpresas."
      : obj.id === "conferir" ? "Pelas suas respostas, vale uma análise da documentação do imóvel." : `Pelas suas respostas, vale uma análise da documentação antes de ${obj.verbo}.`;
    return `<div class="diag-resultado">
      <svg class="diag-check" viewBox="0 0 56 56" fill="none" stroke="#C26A3D" stroke-width="2"><circle cx="28" cy="28" r="26"/><path d="M17 29 L25 37 L40 20" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
      <h3>${texto}</h3>
      <a class="btn btn-cobre" target="_blank" rel="noopener" href="${linkWhats(mensagem())}">Enviar para a Dra. Vitoria</a>
      <button class="btn btn-linha" data-refazer>Refazer</button></div>`;
  }
  function mensagem() {
    const linhas = PERGUNTAS.map((q, i) => `${i + 1}. ${q.curto}: ${diag.respostas[q.id] || "-"}`);
    const obj = OBJETIVOS.find((o) => o.id === diag.objetivo);
    return `Olá, Dra. Vitoria! Fiz o diagnóstico do imóvel no seu site ⚖️\n\n${linhas.join("\n")}\nObjetivo: ${obj ? obj.nome : "-"}\n\nGostaria de agendar uma análise.`;
  }
  function proximoPendente() {
    const i = PERGUNTAS.findIndex((q) => !diag.respostas[q.id]);
    if (i >= 0) return i;
    return diag.objetivo ? PERGUNTAS.length + 1 : PERGUNTAS.length;
  }
  function mostrar(i, voouDe) {
    diag.passo = i;
    const velho = palco.firstElementChild;
    const entrar = () => {
      palco.innerHTML = htmlPasso(i);
      ligar();
      progresso();
      if (reduzir) return;
      const novos = $$(".diag-n, h3, .diag-op, .diag-voltar, .diag-resultado .btn", palco);
      gsap.fromTo(novos, { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .7, stagger: .06, ease: "power2.out" });
      const ck = $(".diag-check", palco);
      if (ck) { $$("circle, path", ck).forEach(traco); gsap.to($$("circle, path", ck), { strokeDashoffset: 0, duration: .7, stagger: .3, ease: "power2.inOut" }); }
    };
    if (!velho || reduzir) return entrar();
    if (voouDe) { // o cartão escolhido encolhe e voa até a barra de progresso
      const alvo = $("#dp-num").getBoundingClientRect(), r = voouDe.getBoundingClientRect();
      gsap.to(voouDe, { x: alvo.left - r.left - r.width / 2 + 10, y: alvo.top - r.top - r.height / 2 + 8, scale: .15, autoAlpha: 0, duration: .55, ease: "power2.in" });
      gsap.to($$(".diag-op:not(.escolhida), h3, .diag-n, .diag-voltar", velho), { y: -20, autoAlpha: 0, duration: .3, stagger: .03, onComplete: entrar });
    } else gsap.to(velho, { y: -20, autoAlpha: 0, duration: .25, onComplete: entrar });
  }
  function irPasso(i) { diag.editando = true; mostrar(i); }
  function ligar() {
    if (!reduzir) $$(".diag-op[data-r]", palco).forEach((b) => {
      const lado = b.dataset.r === "Sim" ? .2 : -.2;
      b.addEventListener("pointerenter", (e) => e.pointerType === "mouse" && preverLado(lado));
      b.addEventListener("pointerleave", (e) => e.pointerType === "mouse" && preverLado(0));
      b.addEventListener("focus", () => preverLado(lado)); b.addEventListener("blur", () => preverLado(0));
    });
    if (temHover && !reduzir) $$(".diag-op", palco).forEach((b) => { // cartão inclina de leve e a luz segue o mouse
      const rx = gsap.quickTo(b, "rotationX", { duration: .5, ease: "power3" }), ry = gsap.quickTo(b, "rotationY", { duration: .5, ease: "power3" });
      gsap.set(b, { transformPerspective: 700 });
      b.addEventListener("pointermove", (e) => {
        const r = b.getBoundingClientRect(), nx = (e.clientX - r.left) / r.width, ny = (e.clientY - r.top) / r.height;
        b.style.setProperty("--mx", nx * 100 + "%"); b.style.setProperty("--my", ny * 100 + "%");
        rx((.5 - ny) * 10); ry((nx - .5) * 12);
      });
      b.addEventListener("pointerleave", () => { rx(0); ry(0); });
    });
    $$(".diag-op[data-r]", palco).forEach((b) => b.addEventListener("click", () => {
      if (palco.dataset.ocupado) return; palco.dataset.ocupado = 1;
      const q = PERGUNTAS[diag.passo];
      diag.respostas[q.id] = b.dataset.r;
      b.classList.add("escolhida");
      desenharChips(); progresso();
      voarDoc(b, b.dataset.r, () => { trocarPose(); });
      setTimeout(() => { delete palco.dataset.ocupado; mostrar(diag.editando ? proximoPendente() : diag.passo + 1, b); diag.editando = false; }, reduzir ? 0 : 380);
    }));
    $$(".diag-op[data-o]", palco).forEach((b) => b.addEventListener("click", () => {
      diag.objetivo = b.dataset.o; b.classList.add("escolhida"); desenharChips();
      mostrar(proximoPendente(), b);
    }));
    $("[data-voltar]", palco)?.addEventListener("click", () => mostrar(Math.max(0, diag.passo - 1)));
    $("[data-refazer]", palco)?.addEventListener("click", () => {
      diag.respostas = {}; diag.objetivo = null; desenharChips(); trocarPose(); mostrar(0);
    });
  }
  palco.innerHTML = htmlPasso(0); ligar(); progresso();
  // (sem giro com mouse/giroscópio: a balança do Diagnóstico fica parada até a resposta mudar)
  // entrada da seção
  if (!reduzir) {
    gsap.fromTo(".diag-balanca", { y: 34, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.5, ease: "power2.out",
      scrollTrigger: { trigger: ".diag", start: "top 70%", toggleActions: "play none none reverse" } });
    gsap.fromTo([".diag-progresso", "#diag-palco", ".diag-aviso"], { y: 22, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.2, stagger: .12, ease: "power2.out",
      scrollTrigger: { trigger: ".diag", start: "top 65%", toggleActions: "play none none reverse" } });
  }
}

/* =========================================================================
   10. Raio-X (lupa + pontos)
   ========================================================================= */
function montarRaioX() {
  const sec = $(".raiox"), area = $("#rx-area"), zoom = $("#rx-zoom"), raio = $(".rx-raio"), lupa = $("#rx-lupa"), cartao = $("#rx-cartao");
  // só baixa as imagens perto da seção
  const io = new IntersectionObserver((es) => {
    if (!es.some((e) => e.isIntersecting)) return; io.disconnect();
    $$("img[data-src]", sec).forEach((im) => { im.src = im.dataset.src; im.removeAttribute("data-src"); });
  }, { rootMargin: "600px 0px" });
  io.observe(sec);

  const R = () => (celular() ? 74 : 118);
  const pos = { x: -999, y: -999, cx: -999, cy: -999, d: 0, dAlvo: 0 };
  let rodando = false, escala = 1;
  function tick() {
    pos.cx += (pos.x - pos.cx) * .22; pos.cy += (pos.y - pos.cy) * .22; pos.d += (pos.dAlvo - pos.d) * .18;
    const zr = zoom.getBoundingClientRect(), ar = area.getBoundingClientRect();
    raio.style.setProperty("--lx", ((pos.cx - zr.left) / escala).toFixed(1) + "px");
    raio.style.setProperty("--ly", ((pos.cy - zr.top) / escala).toFixed(1) + "px");
    raio.style.setProperty("--lr", (pos.d / 2 / escala).toFixed(1) + "px");
    lupa.style.transform = `translate(${(pos.cx - ar.left).toFixed(1)}px, ${(pos.cy - ar.top).toFixed(1)}px)`;
    lupa.style.setProperty("--d", pos.d.toFixed(1) + "px");
    lupa.style.setProperty("--cabo", temHover ? 1 : 0);
    if (Math.abs(pos.x - pos.cx) + Math.abs(pos.y - pos.cy) + Math.abs(pos.dAlvo - pos.d) < .4) { rodando = false; gsap.ticker.remove(tick); }
  }
  const acordar = () => { if (!rodando) { rodando = true; gsap.ticker.add(tick); } };
  area.addEventListener("pointermove", (e) => {
    pos.x = e.clientX; pos.y = e.clientY;
    if (pos.cx < -900) { pos.cx = pos.x; pos.cy = pos.y; }
    pos.dAlvo = R() * 2; acordar();
  });
  area.addEventListener("pointerdown", (e) => { pos.x = pos.cx = e.clientX; pos.y = pos.cy = e.clientY; pos.dAlvo = R() * 2; acordar(); });
  area.addEventListener("pointerleave", () => { pos.dAlvo = 0; acordar(); });

  const tg = $("#rx-toggle");
  tg.addEventListener("click", () => { const on = !area.classList.contains("todo"); area.classList.toggle("todo", on); tg.setAttribute("aria-pressed", on); tg.textContent = on ? "Ver a casa" : "Ver raio-x"; });

  // pontos: zoom + cartão
  let aberto = -1;
  function abrir(i) {
    const p = PONTOS_RAIOX[i]; aberto = i;
    const W = area.offsetWidth, H = area.offsetHeight, s = 1.6;
    const cx = celular() ? W / 2 : W * .36, cy = celular() ? H * .4 : H / 2;
    escala = s;
    gsap.to(zoom, { scale: s, x: cx - W / 2 - (p.x / 100 * W - W / 2) * s, y: cy - H / 2 - (p.y / 100 * H - H / 2) * s, duration: reduzir ? 0 : .8, ease: "power3.inOut" });
    $("#rx-c-kicker").textContent = `PONTO 0${i + 1} DE 0${PONTOS_RAIOX.length}`;
    $("#rx-c-nome").textContent = p.nome; $("#rx-c-l1").textContent = p.linhas[0]; $("#rx-c-l2").textContent = p.linhas[1];
    $("#rx-c-btn").href = linkWhats(`Olá, Dra. Vitoria! Vi o Raio-X no site e tenho uma dúvida sobre ${p.nome.toLowerCase()} do meu imóvel.`);
    cartao.hidden = false;
    if (!reduzir) gsap.fromTo(cartao, { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .5, ease: "power3.out", delay: .25 });
    area.classList.add("todo"); // com zoom, mostra o raio-x inteiro
  }
  function fechar() {
    if (aberto < 0) return; aberto = -1; escala = 1;
    gsap.to(zoom, { scale: 1, x: 0, y: 0, duration: reduzir ? 0 : .7, ease: "power3.inOut" });
    if (tg.getAttribute("aria-pressed") !== "true") area.classList.remove("todo");
    gsap.to(cartao, { autoAlpha: 0, y: 30, duration: .3, onComplete: () => (cartao.hidden = true) });
  }
  $$(".rx-ponto", area).forEach((b) => b.addEventListener("click", (e) => { e.stopPropagation(); abrir(+b.dataset.i); }));
  area.addEventListener("click", (e) => { if (!e.target.closest(".rx-ponto")) fechar(); });
  $("#rx-fechar").addEventListener("click", fechar);
  addEventListener("keydown", (e) => e.key === "Escape" && fechar());
  ScrollTrigger.create({ trigger: sec, start: "top top", end: "bottom top", onLeave: fechar, onLeaveBack: fechar });

  if (!reduzir) gsap.fromTo(area, { y: 28, autoAlpha: 0, scale: .985 }, { y: 0, autoAlpha: 1, scale: 1, duration: 1.5, ease: "power2.out",
    scrollTrigger: { trigger: area, start: "top 85%", toggleActions: "play none none reverse" } });
}

/* =========================================================================
   11. Quem é, Conteúdos, Como funciona, CTA
   ========================================================================= */
function montarQuem() {
  const linhas = $$(".quem-texto [data-linhas]").flatMap((p) => quebrarLinhas(p));
  if (reduzir) return;
  gsap.set(".ass-revela", { scaleX: 0, transformOrigin: "0% 50%" });
  const tl = gsap.timeline({ scrollTrigger: { trigger: ".quem", start: "top 65%", toggleActions: "play none none reverse" } });
  tl.fromTo(".qf-in", { clipPath: "inset(100% 0% 0% 0% round 200px 200px 18px 18px)" }, { clipPath: "inset(0% 0% 0% 0% round 200px 200px 18px 18px)", duration: 1.2, ease: "power3.inOut" }, 0)
    .fromTo([".qf-img", ".qf-ph"], { scale: 1.25 }, { scale: 1, duration: 1.5, ease: "power3.out" }, .1)
    .fromTo(".quem-selo", { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 1, ease: "power2.out" }, 1.9)
    .fromTo(linhas, { yPercent: 105 }, { yPercent: 0, duration: 1.1, stagger: .06, ease: "power2.out" }, .35)
    .fromTo(".ass-revela", { scaleX: 0 }, { scaleX: 1, transformOrigin: "0% 50%", duration: 1.4, ease: "power1.inOut" }, 1.1);
}
function montarInsta() {
  const tr = $("#insta-trilho");
  const base = $$(".story", tr);
  if (temHover) { // arrastar com o mouse
    let x0 = 0, s0 = 0, ativo = false;
    tr.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse") return; ativo = true; x0 = e.clientX; s0 = tr.scrollLeft; tr.classList.add("arrastando"); tr.setPointerCapture(e.pointerId); });
    tr.addEventListener("pointermove", (e) => { if (!ativo) return; tr.scrollLeft = s0 - (e.clientX - x0); });
    const solta = () => { if (!ativo) return; ativo = false; tr.classList.remove("arrastando"); };
    tr.addEventListener("pointerup", solta); tr.addEventListener("pointercancel", solta);
  }
  const entrar = () => gsap.fromTo($$(".story", tr), { y: 36, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.3, stagger: .06, ease: "power2.out",
    scrollTrigger: { trigger: tr, start: "top 85%", toggleActions: "play none none reverse" } });
  if (reduzir) { entrar(); return; }

  // Esteira infinita: os cards passam sozinhos da direita pra esquerda, sem parar e sem fim.
  // Com 5 cards eles cabiam inteiros numa tela larga e não havia pra onde correr; por isso o
  // conjunto é copiado até sobrar dos dois lados, e a rolagem "pula" um conjunto inteiro sem a
  // pessoa perceber. Toque e arrastar pausam (hover não: com o mouse parado em cima ela pareceria quebrada); ao soltar, ela volta logo (mouse na hora, dedo em .4 s).
  tr.classList.add("esteira");
  const copia = () => base.forEach((el) => { const c = el.cloneNode(true); c.setAttribute("aria-hidden", "true"); c.classList.add("story-copia"); tr.appendChild(c); });
  let setW = 0;
  const medir = () => {
    const todos = $$(".story", tr);
    setW = todos[base.length].offsetLeft - todos[0].offsetLeft;
    while (tr.scrollWidth - tr.clientWidth < setW * 2 + 10) copia();
  };
  copia(); copia(); medir();
  entrar();
  let pos = setW; tr.scrollLeft = pos;
  const VEL = celular() ? 60 : 80; // px por segundo (pedido do Gabriel: 38/48 ficou lento)
  let visivel = false, pausas = 0, retoma = 0, ult = 0, rodando = false, parou = true;
  const encaixa = (x) => (x < setW * .5 ? x + setW : x > setW * 1.5 ? x - setW : x);
  function andar(t) {
    if (!visivel) { rodando = false; ult = 0; return; }
    requestAnimationFrame(andar);
    const dt = ult ? Math.min(.05, (t - ult) / 1000) : 0; ult = t;
    if (pausas > 0 || t < retoma) { pos = tr.scrollLeft; parou = true; return; } // a pessoa mexe: segue o dedo
    if (parou) { parou = false; retoma = t; } // voltou: acelera de 0 à velocidade cheia em .5 s (sem tranco)
    const arranque = Math.min(1, (t - retoma) / 500);
    pos = encaixa(pos + VEL * arranque * dt); tr.scrollLeft = pos;
  }
  const ligar = () => { if (rodando || !visivel) return; rodando = true; pos = tr.scrollLeft; requestAnimationFrame(andar); };
  // Rolagem manual (dedo, arrastar) também pode cruzar a ponta: encaixa de volta no conjunto do meio.
  tr.addEventListener("scroll", () => {
    if (pausas === 0 && performance.now() >= retoma) return;
    const n = encaixa(tr.scrollLeft); if (n !== tr.scrollLeft) tr.scrollLeft = n; pos = n;
  }, { passive: true });
  const pausa = () => { pausas++; };
  // volta logo (pedido do Gabriel: 2 s parecia travado). Mouse: na hora; dedo: .4 s, pra não cortar o deslize.
  const solta = (ms = 0) => { pausas = Math.max(0, pausas - 1); retoma = performance.now() + ms; };
  tr.addEventListener("touchstart", pausa, { passive: true });
  const soltaDedo = () => solta(400);
  tr.addEventListener("touchend", soltaDedo, { passive: true }); tr.addEventListener("touchcancel", soltaDedo, { passive: true });
  if (temHover) { tr.addEventListener("pointerdown", (e) => { if (e.pointerType === "mouse") { pausa(); addEventListener("pointerup", () => solta(0), { once: true }); } }); }
  // Roda: só a horizontal (trackpad de lado) mexe na esteira; a vertical continua descendo a página.
  tr.addEventListener("wheel", (e) => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) retoma = performance.now() + 400; }, { passive: true });
  addEventListener("resize", () => { medir(); pos = encaixa(tr.scrollLeft); });
  new IntersectionObserver(([e]) => { visivel = e.isIntersecting; if (visivel) ligar(); }, { threshold: 0 }).observe(tr);
}
function montarComo() {
  if (reduzir) return;
  // Uma linha só manda no ritmo: ela se desenha com a rolagem e cada passo acende no instante
  // em que a ponta da linha chega no ponto dele (nada aparece antes nem depois da linha).
  const fio = $(".como-trilho i"), itens = $$("#como-passos li"), deitado = () => !celular();
  const ondeEsta = (li) => { // onde fica o ponto do passo, de 0 a 1, ao longo do trilho
    const t = $(".como-trilho").getBoundingClientRect(), b = li.getBoundingClientRect();
    return deitado() ? (b.left - t.left) / t.width : (b.top + 12 - t.top) / t.height;
  };
  let marcos = [];
  const medir = () => (marcos = itens.map((li) => gsap.utils.clamp(0, 1, ondeEsta(li))));
  gsap.set(itens, { y: 18, autoAlpha: 0 });
  ScrollTrigger.create({
    trigger: ".como-linha", start: () => (deitado() ? "top 72%" : "top 78%"), end: () => (deitado() ? "top 28%" : "bottom 62%"), scrub: 1.2, invalidateOnRefresh: true,
    onRefresh: medir,
    onUpdate: (st) => {
      const p = st.progress;
      gsap.set(fio, deitado() ? { scaleX: p, scaleY: 1 } : { scaleY: p, scaleX: 1 });
      itens.forEach((li, i) => {
        const chegou = p >= marcos[i] - .001;
        if (chegou !== li.classList.contains("aceso")) {
          li.classList.toggle("aceso", chegou);
          gsap.to(li, { y: chegou ? 0 : 18, autoAlpha: chegou ? 1 : 0, duration: chegou ? 1 : .5, ease: "power2.out", overwrite: true });
        }
      });
    },
  });
  medir();
}
function montarCta() {
  const caixa = $("#cta-logo"), giro = $(".cl-giro"), brilho = $(".cl-brilho"), dica = $(".cta-dica");
  if (reduzir) return;
  gsap.fromTo(caixa, { y: 34, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.6, ease: "power2.out", scrollTrigger: { trigger: ".cta", start: "top 70%", toggleActions: "play none none reverse" } });
  gsap.fromTo(".cta .btn", { y: 16, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.2, ease: "power2.out", scrollTrigger: { trigger: ".cta", start: "top 55%", toggleActions: "play none none reverse" } });
  // A logo em metal: flutua de leve, a luz passa pelo metal ao chegar e de tempos em tempos,
  // e inclina com o mouse (computador) ou com o giroscópio (celular).
  const flut = gsap.to(".cl-in", { y: -8, duration: 2.8, yoyo: true, repeat: -1, ease: "sine.inOut", paused: true });
  const luz = { x: 130 }, pintar = () => brilho.style.setProperty("--bx", luz.x + "%");
  const passada = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 3.4 })
    .fromTo(luz, { x: 130 }, { x: -30, duration: 1.3, ease: "power2.inOut", onUpdate: pintar });
  let visivel = false;
  new IntersectionObserver((es) => {
    visivel = es[0].isIntersecting;
    flut.paused(!visivel); passada.paused(!visivel);
  }).observe(caixa);
  const ry = gsap.quickTo(giro, "rotationY", { duration: 1.2, ease: "power3" }), rx = gsap.quickTo(giro, "rotationX", { duration: 1.2, ease: "power3" });
  const inclinar = (nx, ny) => { ry(nx * 34); rx(-ny * 22); };

  if (temHover) {
    const cta = $(".cta");
    cta.addEventListener("pointermove", (e) => inclinar(e.clientX / innerWidth - .5, e.clientY / innerHeight - .5));
    cta.addEventListener("pointerleave", () => inclinar(0, 0));
    return;
  }
  // Celular: enquanto o sensor não responde, a logo balança sozinha, de leve.
  let balanco = gsap.fromTo(giro, { rotationY: -10 }, { rotationY: 10, duration: 3, yoyo: true, repeat: -1, ease: "sine.inOut" });
  if (!("DeviceOrientationEvent" in window)) return;
  if (typeof DeviceOrientationEvent.requestPermission === "function") dica.textContent = "Toque e incline o celular"; // iPhone pede licença no 1º toque
  dica.hidden = false;
  let usou = false;
  giroscopio((nx, ny) => {
    if (!visivel) return;
    if (!usou) {
      if (Math.abs(nx) < .1) return; // só assume quando a pessoa inclina de verdade
      usou = true; balanco.kill(); gsap.to(dica, { autoAlpha: 0, duration: .6 });
    }
    inclinar(gsap.utils.clamp(-.6, .6, nx * 1.6), gsap.utils.clamp(-.5, .5, ny * 1.2));
  });
}

/* =========================================================================
   11a. Perguntas que eu mais ouço (livro de registro: a página vira)
   ========================================================================= */
function montarFaq() {
  const livro = $("#faq-livro"), lista = $("#faq-lista"), dir = $("#faq-dir"), esq = $("#faq-esq");
  const n2 = (i) => String(i + 1).padStart(2, "0");
  let atual = 0, ocupado = false, aberto = false;
  lista.innerHTML = FAQ.map((f, i) => `<li><button type="button" data-i="${i}" aria-controls="faq-dir"><small>${n2(i)}</small>${f.p}</button></li>`).join("");
  // Esquerda = as perguntas; direita = a resposta (é ela o título da página). Clicar troca só o lado direito, sem virar folha.
  const resposta = (i) => `<div class="faq-r"><p class="faq-rot"><span>RESPOSTA ${n2(i)}</span><span>FLS. ${n2(i)}</span></p>
    <p class="faq-ref">${FAQ[i].p}</p>
    <p class="faq-resp">${FAQ[i].r}</p>
    <a class="btn btn-escuro" target="_blank" rel="noopener" href="${linkWhats(msgFaq(FAQ[i].p))}">Perguntar sobre isso</a>
    <div class="faq-pe"><button class="faq-voltar" type="button">← Perguntas</button><span>Vitoria Holtz Sulino</span></div></div>`;
  const mostrar = (i) => {
    atual = i; dir.innerHTML = resposta(i);
    $(".faq-voltar", dir).addEventListener("click", fecharCel);
    $$("button", lista).forEach((b, k) => b.setAttribute("aria-current", k === i ? "true" : "false"));
  };
  mostrar(0);
  const partes = () => $$(".faq-rot, .faq-ref, .faq-resp, .btn, .faq-pe", dir);
  const entrar = () => gsap.fromTo(partes(), { y: 14, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.1, stagger: .1, ease: "power2.out", onComplete: () => (ocupado = false) });

  // Computador: a resposta antiga some devagar e a nova entra linha a linha, no mesmo lugar.
  function trocar(i) {
    if (ocupado || i === atual) return;
    if (reduzir) return mostrar(i);
    ocupado = true;
    $$("button", lista).forEach((b, k) => b.setAttribute("aria-current", k === i ? "true" : "false"));
    gsap.to(partes(), { y: -10, autoAlpha: 0, duration: .45, stagger: .04, ease: "power2.in", onComplete: () => { mostrar(i); entrar(); } });
  }
  // Celular: uma página só. As perguntas saem esmaecendo e a resposta entra no lugar; "← Perguntas" volta.
  function abrirCel(i) {
    if (ocupado) return;
    aberto = true;
    if (reduzir) { mostrar(i); return gsap.set(esq, { autoAlpha: 0 }); }
    ocupado = true;
    gsap.to(esq, { autoAlpha: 0, y: -10, duration: .5, ease: "power2.in", onComplete: () => { mostrar(i); entrar(); } });
  }
  function fecharCel() {
    if (!aberto || ocupado) return;
    aberto = false;
    if (reduzir) return gsap.set(esq, { autoAlpha: 1, y: 0 });
    ocupado = true;
    gsap.fromTo(esq, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: .9, ease: "power2.out", onComplete: () => (ocupado = false) });
  }
  lista.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-i]"); if (!b) return;
    if (celular()) abrirCel(+b.dataset.i); else trocar(+b.dataset.i);
  });
  addEventListener("resize", () => { if (!celular() && aberto) { aberto = false; gsap.set(esq, { clearProps: "all" }); } });

  if (reduzir) return;
  gsap.fromTo(livro, { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.3, ease: "power2.out",
    scrollTrigger: { trigger: livro, start: "top 88%", toggleActions: "play none none reverse" } });
  // A capa abre uma vez, quando o livro aparece. No computador o verso da capa é o próprio índice (cai na página da esquerda).
  const pc = !celular();
  const capa = document.createElement("div");
  capa.className = "faq-capa"; capa.setAttribute("aria-hidden", "true"); capa.inert = true;
  capa.innerHTML = `<div class="faq-frente"><img src="assets/logo-vh-topo.webp" alt="" width="144" height="138"><span>LIVRO DE DÚVIDAS</span></div><div class="faq-verso">${pc ? `<div class="faq-pag faq-esq-copia">${esq.innerHTML.replace(/ id="[^"]*"/g, "")}</div>` : ""}</div>`;
  livro.appendChild(capa);
  if (pc) gsap.set(esq, { autoAlpha: 0 });
  ScrollTrigger.create({ trigger: livro, start: "top 62%", once: true, onEnter: () => {
    gsap.timeline({ delay: .15, onComplete: () => { gsap.set(esq, { autoAlpha: 1 }); capa.remove(); } })
      .fromTo(capa, { rotationY: 0 }, { rotationY: -180, duration: 2.2, ease: "power2.inOut" })
      .to(capa, { autoAlpha: 0, duration: .4 }, pc ? 2.2 : 1.75);
  } });
}
function montarTitulos() {
  $$("main section:not(.abertura) [data-letras]").forEach((el) => {
    const letras = letrasEmMascara(el);
    if (reduzir) return;
    gsap.fromTo(letras, { yPercent: 115 }, { yPercent: 0, duration: 1.05, ease: "power2.out", stagger: .016,
      scrollTrigger: { trigger: el, start: "top 92%", toggleActions: "play none none reverse" } });
  });
}

/* =========================================================================
   11b. Passagens entre seções (presas à rolagem, leves)
   ========================================================================= */
function montarTransicoes() {
  if (reduzir) return;
  // Nada passa por cima de nada: enquanto a próxima seção sobe, o conteúdo da que sai
  // sobe um pouco mais rápido (parallax), encolhe pra cima e esmaece. Ele se afasta da
  // próxima seção, então nunca fica coberto nem cortado.
  const SAI = [[".vit-palco", ".quem"], [".quem-grid", ".docs"], [".docs-palco", ".horizontal"], [".hz-palco", ".diag"], [".diag-grid", ".raiox"], [".raiox > :not(.rx-cartao)", ".insta"], [".como > *", ".faq"], [".faq > *", ".cta"]];
  // sempre o CONTEÚDO, nunca a seção com o fundo (o fundo subindo deixa faixa preta), nem seção presa ou com filho position: fixed
  SAI.forEach(([sai, prox]) => {
    gsap.fromTo(sai, { scale: 1, y: 0, autoAlpha: 1 }, { scale: .96, y: () => -innerHeight * .1, autoAlpha: .55, ease: "none", transformOrigin: "50% 0%",
      scrollTrigger: { trigger: prox, start: "top 50%", end: "top top", scrub: 1.2, invalidateOnRefresh: true } }); // só depois que a próxima já ocupa meia tela: nunca enquanto a pessoa ainda lê
  });
}

/* =========================================================================
   12. Topo, WhatsApp flutuante, cursor, botões magnéticos, pausa fora da tela
   ========================================================================= */
const topo = $("#topo");
let ultimaCor = 0;
// O menu NUNCA some (pedido do Gabriel, 07/12): esconder ao descer fazia ele "travar" nas cenas presas,
// onde a rolagem vai e volta alguns pixels. Ele só troca de cor: letra escura em fundo claro, clara em fundo escuro.
// A cor vem do fundo real que está embaixo do menu (não de uma lista de seções), então seção nova ou fundo trocado já funcionam.
function luz(cor) {
  const m = cor && cor.match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?/);
  if (!m || (m[4] !== undefined && +m[4] < .5)) return null;
  return (.2126 * m[1] + .7152 * m[2] + .0722 * m[3]) / 255;
}
function fundoClaro() {
  const y = topo.offsetHeight + 2;
  for (const n of document.elementsFromPoint(innerWidth / 2, y)) {
    if (topo.contains(n) || n.closest("#menu-cel")) continue;
    if (n.getBoundingClientRect().width < innerWidth * .9) continue; // card, foto ou botão: só conta o fundo da seção (o que ocupa a largura toda)
    const vit = n.closest(".vitrine");
    if (vit) return vit.classList.contains("tema-claro");
    const cs = getComputedStyle(n);
    let l = luz(cs.backgroundColor);
    if (l === null && cs.backgroundImage.includes("gradient")) l = luz(cs.backgroundImage);
    if (l !== null) return l > .5;
  }
  return false;
}
function atualizarTopo() {
  const y = lenis ? lenis.scroll : scrollY;
  topo.classList.toggle("rolou", y > 40);
  const agora = performance.now(); if (agora - ultimaCor < 80) return; ultimaCor = agora;
  topo.classList.toggle("claro", fundoClaro());
}
function montarTopo() {
  if (lenis) lenis.on("scroll", atualizarTopo); else addEventListener("scroll", atualizarTopo, { passive: true });
  atualizarTopo();
  montarMenuCelular();
}
// Menu do celular: no celular SEMPRE tem menu (o do computador some abaixo de 900px).
// Abre em círculo a partir do botão, os links sobem em sequência, a rolagem fica parada enquanto está aberto.
function montarMenuCelular() {
  const btn = $("#menu-btn"), painel = $("#menu-cel"), links = $$(".menu-cel-links a, .menu-cel-pe > *", painel);
  let aberto = false, anim = null;
  const origem = () => { const r = btn.getBoundingClientRect(); return `${r.left + r.width / 2}px ${r.top + r.height / 2}px`; };
  function abrir() {
    aberto = true; painel.hidden = false; lenis?.stop();
    topo.classList.add("menu-aberto"); document.body.classList.add("menu-aberto");
    btn.setAttribute("aria-expanded", "true"); btn.setAttribute("aria-label", "Fechar menu");
    anim?.kill();
    if (reduzir) { gsap.set(painel, { clipPath: "none" }); gsap.set(links, { autoAlpha: 1, y: 0 }); }
    else anim = gsap.timeline()
      .fromTo(painel, { clipPath: `circle(0px at ${origem()})` }, { clipPath: `circle(${Math.hypot(innerWidth, innerHeight) * 1.05}px at ${origem()})`, duration: .7, ease: "power3.inOut" })
      .fromTo(links, { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: .7, stagger: .045, ease: "power2.out" }, .25);
    links[0].focus({ preventScroll: true });
  }
  function fechar(depois) {
    if (!aberto) return; aberto = false;
    topo.classList.remove("menu-aberto"); document.body.classList.remove("menu-aberto");
    btn.setAttribute("aria-expanded", "false"); btn.setAttribute("aria-label", "Abrir menu");
    lenis?.start();
    const fim = () => { painel.hidden = true; depois?.(); };
    anim?.kill();
    if (reduzir) return fim();
    anim = gsap.to(painel, { clipPath: `circle(0px at ${origem()})`, duration: .5, ease: "power3.inOut", onComplete: fim });
  }
  btn.addEventListener("click", () => (aberto ? fechar() : abrir()));
  addEventListener("keydown", (e) => e.key === "Escape" && aberto && (fechar(), btn.focus()));
  // link do menu: fecha e solta a rolagem ANTES do clique chegar no rolador global (document)
  $$(".menu-cel-links a", painel).forEach((a) => a.addEventListener("click", () => fechar()));
  matchMedia("(min-width: 900px)").addEventListener("change", (e) => e.matches && fechar());
}
function montarWhatsFlutuante() {
  const wa = $(".wa-flutuante"); const vistos = new Set();
  const io = new IntersectionObserver((es) => {
    es.forEach((e) => (e.intersectionRatio > .35 ? vistos.add(e.target) : vistos.delete(e.target)));
    wa.classList.toggle("oculto", vistos.size > 0);
  }, { threshold: [0, .35, .7] });
  $$("[data-tem-pedido], .abertura").forEach((s) => io.observe(s));
}
function montarMagneticos() {
  if (!temHover || reduzir) return;
  $$(".btn-topo, .wa-flutuante, .ab-botoes .btn, .docs-rodape .btn").forEach((b) => {
    b.addEventListener("pointermove", (e) => {
      const r = b.getBoundingClientRect();
      b.style.translate = `${((e.clientX - r.left - r.width / 2) * .28).toFixed(1)}px ${((e.clientY - r.top - r.height / 2) * .4 - 2).toFixed(1)}px`;
    });
    b.addEventListener("pointerleave", () => (b.style.translate = ""));
  });
}
function pausarForaDaTela() {
  if (reduzir || !("IntersectionObserver" in window)) return;
  const pausados = new Map();
  const io = new IntersectionObserver((ents) => ents.forEach((e) => {
    const sec = e.target;
    if (e.isIntersecting) { sec.classList.remove("fora-da-tela"); (pausados.get(sec) || []).forEach((t) => t.resume()); pausados.delete(sec); }
    else {
      sec.classList.add("fora-da-tela");
      const tws = gsap.getTweensOf(sec.querySelectorAll("*")).filter((t) => t.repeat() === -1 && !t.paused());
      tws.forEach((t) => t.pause()); pausados.set(sec, tws);
    }
  }), { rootMargin: "200px 0px" });
  $$("main > section, .rodape").forEach((s) => io.observe(s));
}

/* =========================================================================
   13. Início
   ========================================================================= */
(async function iniciar() {
  preencherDados();
  iniciarLenis();
  await carregar();

  const entrada = prepararAbertura();
  montarSaidaAbertura();
  montarAto();
  await respirar();
  montarVitrine();
  montarDocs();
  montarHorizontal();
  await respirar();
  montarDiagnostico();
  montarRaioX();
  montarQuem();
  montarInsta();
  montarComo();
  montarFaq();
  montarCta();
  montarTitulos();
  montarTransicoes();
  montarTopo();
  montarWhatsFlutuante();
  montarMagneticos();
  pausarForaDaTela();
  gsap.set(".ab-casa", { transformPerspective: 900 });
  giroscopio((nx, ny) => { gsap.to(".ab-casa", { rotationY: nx * 14, rotationX: -ny * 8, duration: .8, overwrite: "auto" }); });
  if (temHover && !reduzir) { // tilt da foto da abertura com o mouse
    const ry = gsap.quickTo(".ab-casa", "rotationY", { duration: .9, ease: "power3" }), rx = gsap.quickTo(".ab-casa", "rotationX", { duration: .9, ease: "power3" });
    const fx = $$(".ab-float").map((f, i) => ({ x: gsap.quickTo(f, "x", { duration: 1, ease: "power3" }), k: [30, 18, 44][i] }));
    $(".abertura").addEventListener("pointermove", (e) => {
      const nx = e.clientX / innerWidth - .5, ny = e.clientY / innerHeight - .5;
      ry(nx * 12); rx(-ny * 8); fx.forEach((f) => f.x(nx * f.k));
    });
  }

  document.body.classList.remove("carregando");
  ScrollTrigger.refresh();
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  sairDoLoader();
  lenis?.start();
  if (entrada) gsap.delayedCall(.18, () => entrada.play()); // emenda: a abertura começa enquanto o loader se dissolve
  // se a página abriu com #âncora
  if (location.hash && $(location.hash)) setTimeout(() => rolarPara(alvoDaSecao($(location.hash)), 0.01), 400);
})();
