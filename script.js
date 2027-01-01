// WhatsApp number that receives enquiries: country code + number, digits only.
const WHATSAPP = "917357564384";

const $ = id => document.getElementById(id);
const all = q => document.querySelectorAll(q);
const inr = n => "₹" + Math.round(n).toLocaleString("en-IN");
const num = n => Math.round(n).toLocaleString("en-IN");

// Hero bars and scrolling rows (each row is doubled so it loops cleanly)
$("bars").innerHTML = [38, 52, 44, 60, 50, 66, 58, 72, 64, 80, 74, 100].map((h, i) => `<i style="height:${h}%;animation-delay:${i * 50}ms"></i>`).join("");
const loop = (id, list) => { const h = list.map(t => `<span>${t}</span>`).join(""); $(id).innerHTML = h + `<div aria-hidden="true" style="display:contents">${h}</div>`; };
loop("brands", ["Sanskriti Vintage", "Jywas Beauty", "UpcycledDress", "Rarebond Studios", "Seven Century", "Udbhav Utsav", "KreatvKraft", "OoakVogue", "Kiwami Fashion", "Jaipur House", "NIARO", "Tasveer Photo Studio"]);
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
const RATES = [0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4];
let view = null;
function cpl(cpm, ctr, lead) { return cpm / (1000 * ctr / 100 * lead / 100); }
function update() {
  const B = +$("b").value, M = +$("m").value, C = +$("c").value, L = +$("l").value;
  const views = B / M * 1000, clicks = views * C / 100, leads = clicks * L / 100;
  $("bo").value = inr(B); $("mo").value = inr(M); $("co").value = C.toFixed(1) + "%"; $("lo").value = L + "%";
  $("v1").textContent = num(views); $("v2").textContent = num(clicks); $("v3").textContent = num(leads); $("v4").textContent = inr(cpl(M, C, L));
  $("tb").innerHTML = RATES.map(r => `<tr><td>${r}%</td><td>${inr(cpl(M, r, L))}</td></tr>`).join("");
  draw(M, C, L);
}
function draw(M, C, L) {
  const svg = $("plot"), W = svg.clientWidth, H = 250, l = 62, r = 14, t = 22, b = 34;
  const top = cpl(M, 0.5, L), raw = top / 4, p = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].find(k => k * p >= raw) * p, max = step * 4;
  const X = v => l + (v - 0.5) / 3.5 * (W - l - r), Y = v => t + (1 - v / max) * (H - t - b);
  let s = "";
  for (let i = 0; i <= 4; i++) s += `<line x1="${l}" x2="${W - r}" y1="${Y(i * step)}" y2="${Y(i * step)}" stroke="${i ? "#E2EBE6" : "#15211C"}"/><text x="${l - 10}" y="${Y(i * step) + 4}" text-anchor="end">${inr(i * step)}</text>`;
  for (const v of [1, 2, 3, 4]) s += `<text x="${X(v)}" y="${H - 10}" text-anchor="${v === 4 ? "end" : "middle"}">${v}%</text>`;
  let d = "";
  for (let v = 0.5; v <= 4.001; v += 0.05) d += (d ? "L" : "M") + X(v).toFixed(1) + " " + Y(cpl(M, v, L)).toFixed(1);
  const cx = X(C), cy = Y(cpl(M, C, L)), right = cx > W * 0.6;
  s += `<path d="${d}" fill="none" stroke="#1F5A45" stroke-width="3"/><line id="hair" y1="${t}" y2="${H - b}" stroke="#51635B" visibility="hidden"/>`;
  s += `<circle cx="${cx}" cy="${cy}" r="8" fill="#1F5A45" stroke="#fff" stroke-width="3"/><text class="now" x="${cx + (right ? 0 : 12)}" y="${cy - 14}" text-anchor="${right ? "end" : "start"}">You: ${inr(cpl(M, C, L))}</text>`;
  s += `<rect id="hit" x="${l}" y="0" width="${W - l - r}" height="${H}" fill="transparent"/>`;
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.innerHTML = s; view = { M, L, l, r, W, X, Y };
}
$("plot").addEventListener("pointermove", e => {
  if (!view) return;
  const { M, L, l, r, W, X, Y } = view, px = e.clientX - $("plot").getBoundingClientRect().left;
  const v = Math.min(4, Math.max(0.5, Math.round((0.5 + (px - l) / (W - l - r) * 3.5) * 10) / 10));
  const hair = $("hair"); hair.setAttribute("x1", X(v)); hair.setAttribute("x2", X(v)); hair.setAttribute("visibility", "visible");
  const tip = $("tip"); tip.hidden = false; tip.textContent = `${v.toFixed(1)}% click: ${inr(cpl(M, v, L))} per lead`;
  tip.style.left = Math.min(W - 105, Math.max(105, X(v))) + "px"; tip.style.top = Y(cpl(M, v, L)) - 8 + "px";
});
$("plot").addEventListener("pointerleave", () => { $("tip").hidden = true; $("hair").setAttribute("visibility", "hidden"); });
["b", "m", "c", "l"].forEach(i => $(i).addEventListener("input", update));
addEventListener("resize", update); update();

// Message
const msg = $("msg");
const link = () => { $("wa").href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg.value)}`; };
msg.addEventListener("input", link); link();
all("[data-pack]").forEach(a => a.addEventListener("click", () => {
  msg.value = `Hi Jainova Technologies, I saw your portfolio. I am interested in the ${a.dataset.pack} package for my brand.`; link();
}));

// 3D scroll: the phone turns, its cards move at different depths, sections tilt into place
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const rig = document.querySelector(".rig");
  const floats = [[".f1", 90, -1], [".f2", 150, 1], [".f3", 190, -1], [".f4", 110, 1]].map(([q, z, side]) => ({ el: document.querySelector(q), z, side }));
  const tilts = [...all(".stats>div,.board,.bento article,.frames figure,.grid article,.pack")].map(el => ({ el, top: 0, x: 0, last: -1 }));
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
    const y = scrollY, p = clamp(y / (heroEnd * 0.75));
    if (y < heroEnd) {
      rig.style.transform = `rotateX(${(16 * (1 - p)) * soft}deg) rotateY(${(-26 + 52 * p) * soft}deg) rotateZ(${(3 - 5 * p) * soft}deg)`;
      for (const f of floats) f.el.style.transform = `translate3d(${f.side * p * f.z * 0.35 * soft}px,${-p * f.z * 0.9 * soft}px,${(f.z * (0.3 + p)) * soft}px) rotateY(${-f.side * (16 - 26 * p) * soft}deg)`;
    }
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
