// WhatsApp number that receives enquiries: country code + number, digits only.
const WHATSAPP = "917357564384";

const $ = id => document.getElementById(id);
const all = q => document.querySelectorAll(q);
const inr = n => "₹" + Math.round(n).toLocaleString("en-IN");
const num = n => Math.round(n).toLocaleString("en-IN");

// Scrolling words (the row is doubled so it loops cleanly)
const loop = (id, list) => { const h = list.map(t => `<span>${t}</span>`).join(""); $(id).innerHTML = h + `<div aria-hidden="true" style="display:contents">${h}</div>`; };
loop("words", ["Ads", "Reels", "Leads", "YouTube", "Websites", "Ads", "Reels", "Leads", "YouTube", "Websites"]);

// Brand studio: every picture here is drawn in code
const THEMES = {
  diwali: { t: "Diwali offer", c: "DIWALI20" }, holi: { t: "Holi offer", c: "HOLI20" },
  newyear: { t: "New Year offer", c: "NEW20" }, summer: { t: "Summer sale", c: "SUMMER20" }
};
const ring = (n, r, shape) => Array.from({ length: n }, (_, i) => `<g transform="rotate(${360 / n * i}) translate(0 ${-r})">${shape}</g>`).join("");
const petal = (w, h, f) => `<path d="M0 ${h}C${-w} ${h * .4} ${-w * .6} ${-h * .5} 0 ${-h}C${w * .6} ${-h * .5} ${w} ${h * .4} 0 ${h}Z" fill="${f}"/>`;
const ART = {
  diwali: () => `<g class="spin">${ring(16, 92, petal(13, 26, "var(--z)"))}${ring(16, 64, petal(10, 20, "var(--k)"))}${ring(8, 34, petal(13, 20, "#E0186C"))}${ring(32, 126, '<circle r="3.500" fill="var(--k)"/>')}<circle r="13" fill="var(--k)"/></g>`,
  holi: () => [[-62, -50, 58, "#E0186C"], [52, -72, 48, "#FFB400"], [26, 12, 54, "#12A594"], [-50, 46, 34, "#7A3FF2"], [88, 2, 24, "#E0186C"]].map(([x, y, r, f]) => `<g transform="translate(${x} ${y})" fill="${f}"><circle r="${r}"/>${ring(11, r * 1.16, `<circle r="${r * .13}"/>`)}${ring(7, r * 1.42, `<circle r="${r * .06}"/>`)}</g>`).join(""),
  newyear: () => [[-34, -46, 84, "var(--k)"], [72, 16, 52, "var(--z)"], [-82, 60, 38, "#FF7AA8"]].map(([x, y, r, f]) => `<g transform="translate(${x} ${y})"><g stroke="${f}" stroke-width="3" stroke-linecap="round">${ring(18, r * .62, `<path d="M0 ${r * .3}V${-r * .3}"/>`)}</g><g fill="${f}">${ring(18, r * 1.06, '<circle r="3"/>')}</g></g>`).join(""),
  summer: () => `<g transform="translate(40 -36)"><g class="spin" style="transform-origin:0 0">${ring(14, 104, petal(11, 24, "var(--k)"))}</g><circle r="68" fill="var(--k)"/><circle r="50" fill="#FF8A3C"/></g>`
};
all(".fix").forEach(a => a.innerHTML = `<svg viewBox="-130 -130 260 260" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${ART[a.dataset.art]()}</svg>`);
all(".c3").forEach((c, i) => c.style.setProperty("--i", i));
const studio = document.querySelector(".studio");
function theme(k) {
  studio.dataset.theme = k;
  all(".art").forEach(a => a.innerHTML = `<svg viewBox="-130 -130 260 260" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${ART[k]()}</svg>`);
  all(".t1").forEach(e => e.textContent = THEMES[k].t);
  all(".code").forEach(e => e.textContent = THEMES[k].c);
  all("[data-t]").forEach(b => b.setAttribute("aria-pressed", b.dataset.t === k));
}
all("[data-t]").forEach(b => b.addEventListener("click", () => theme(b.dataset.t)));
const name = () => all(".bn").forEach(e => e.textContent = $("bn").value.trim() || "Your Brand");
$("bn").addEventListener("input", name); name(); theme("diwali");

// Ad planner
const BUDGETS = [25000, 50000, 100000, 150000, 200000];
function update() {
  const B = +$("b").value, M = +$("m").value, C = +$("c").value, L = +$("l").value;
  const leads = b => b / M * 1000 * C / 100 * L / 100;
  $("bo").value = inr(B); $("mo").value = inr(M); $("co").value = C.toFixed(1) + "%"; $("lo").value = L + "%";
  $("v1").textContent = num(B / M * 1000); $("v2").textContent = num(B / M * 10 * C); $("v3").textContent = num(leads(B));
  $("cols").innerHTML = BUDGETS.map(b => `<li><b>${num(leads(b))}</b><i style="height:${b / 200000 * 185}px"></i><span>₹${b < 100000 ? b / 1000 + "K" : b / 100000 + "L"}</span></li>`).join("");
}
["b", "m", "c", "l"].forEach(i => $(i).addEventListener("input", update)); update();

// Message
const msg = $("msg");
const link = () => { $("wa").href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg.value)}`; };
msg.addEventListener("input", link); link();
all("[data-pack]").forEach(a => a.addEventListener("click", () => {
  msg.value = `Hi Jainova Technologies, I saw your portfolio. I am interested in the ${a.dataset.pack} package for my brand.`; link();
}));

// 3D scroll: the ring of work turns, sections tilt into place
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const ring = $("ring");
  const tilts = [...all(".stats>div,.steps li,.board,.bento article,.frames figure,.grid article,.more li,.pack")].map(el => ({ el, top: 0, x: 0, last: -1 }));
  tilts.forEach(t => t.el.classList.add("tilt"));
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  let heroEnd = 1, soft = 1, queued = false;

  function measure() { // layout positions, unaffected by transforms
    soft = innerWidth < 700 ? 0.5 : 1;
    heroEnd = document.querySelector(".hero").offsetHeight;
    for (const t of tilts) {
      let y = 0; for (let e = t.el; e; e = e.offsetParent) y += e.offsetTop;
      const mid = t.el.offsetLeft + t.el.offsetWidth / 2, w = innerWidth;
      t.top = y; t.x = clamp((mid - w / 2) / (w / 2), -1, 1); t.last = -1;
    }
    paint();
  }
  function paint() {
    queued = false;
    const y = scrollY;
    if (y < heroEnd) ring.style.transform = `translateY(${y * -0.05}px) rotateX(${y * -0.012}deg) rotateY(${y * -0.16}deg)`;
    for (const t of tilts) {
      const k = clamp((y + innerHeight - t.top) / (innerHeight * 0.42));
      if (k === t.last) continue;
      t.last = k;
      const r = (1 - k) * (1 - k) * soft;
      t.el.style.transform = r < 0.001 ? "" : `perspective(1100px) translateY(${90 * r}px) rotateX(${-38 * r}deg) rotateY(${t.x * -20 * r}deg) scale(${1 - 0.1 * r})`;
    }
  }
  addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(paint); } }, { passive: true });
  addEventListener("resize", measure); addEventListener("load", measure);
  new ResizeObserver(measure).observe(document.querySelector("main"));
  measure();
}
