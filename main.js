// Varro — opening soon page interactions
(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Year
  document.getElementById("year").textContent = new Date().getFullYear();

  // Opening menu (data in menu-data.js)
  const menu = window.VARRO_MENU;
  const cols = document.getElementById("menu-cols");
  if (menu && cols) {
    const esc = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;");
    const sec = (x) => `<div class="menu-sec"><h3>${esc(x.title)}</h3>${x.items.map(([n, d, p]) =>
      `<div class="menu-item"><div class="menu-line"><span class="n">${esc(n)}</span>${p ? `<span class="dots"></span><span class="p">$${p}</span>` : ""}</div><p>${esc(d)}</p></div>`).join("")}</div>`;
    const S = menu.sections;
    cols.innerHTML = `<div>${S.slice(0, 3).map(sec).join("")}</div><div>${S.slice(3).map(sec).join("")}</div>`;
    document.getElementById("menu-note").textContent = `${menu.note} · ${menu.allergens}`;
  }

  // Nav background on scroll
  const nav = document.getElementById("nav");
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 40);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Reveal on scroll
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }),
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el, i) => {
    el.style.transitionDelay = `${(i % 4) * 90}ms`;
    io.observe(el);
  });

  // Signup form — saved in this browser until a mailing service is connected
  const form = document.getElementById("signup-form");
  const note = document.getElementById("form-note");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = form.email.value.trim();
    const name = form.name.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      note.textContent = "Please enter a valid email address.";
      form.email.focus();
      return;
    }
    try {
      const list = JSON.parse(localStorage.getItem("varro-list") || "[]");
      list.push({ name, email, at: new Date().toISOString() });
      localStorage.setItem("varro-list", JSON.stringify(list));
    } catch (_) { /* storage unavailable */ }
    note.textContent = `You're on the Golden List${name ? ", " + name : ""}! We'll let you know the moment our doors open.`;
    form.reset();
  });

  // Share button
  const shareBtn = document.getElementById("share-btn");
  shareBtn.addEventListener("click", async () => {
    const data = {
      title: "Varro — Opening Soon at the Auburn Mall",
      text: "Varro (cafe · specialty drinks · kitchen & bakery) is opening soon inside the Auburn Mall! ✨☕",
      url: location.href,
    };
    if (navigator.share) {
      try { await navigator.share(data); } catch (_) {}
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(`${data.text} ${data.url}`);
      shareBtn.textContent = "Link Copied!";
      setTimeout(() => (shareBtn.textContent = "Share This Page"), 2200);
    }
  });

  // Gold-dust sparkle field
  if (reduceMotion) return;
  const canvas = document.getElementById("sparkle");
  const ctx = canvas.getContext("2d");
  let w, h, dpr, motes;

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.width = innerWidth * dpr;
    h = canvas.height = innerHeight * dpr;
    const count = Math.round(Math.min(90, (innerWidth * innerHeight) / 16000));
    motes = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: (Math.random() * 1.4 + 0.4) * dpr,
      vy: -(Math.random() * 0.25 + 0.05) * dpr,
      vx: (Math.random() - 0.5) * 0.12 * dpr,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.02 + 0.008,
    }));
  };

  const tick = () => {
    ctx.clearRect(0, 0, w, h);
    for (const m of motes) {
      m.x += m.vx; m.y += m.vy; m.phase += m.speed;
      if (m.y < -10) { m.y = h + 10; m.x = Math.random() * w; }
      const a = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(m.phase));
      const g = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r * 4);
      g.addColorStop(0, `rgba(245, 224, 156, ${a})`);
      g.addColorStop(1, "rgba(214, 178, 106, 0)");
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(m.x, m.y, m.r * 4, 0, Math.PI * 2); ctx.fill();
    }
    requestAnimationFrame(tick);
  };

  resize();
  addEventListener("resize", resize);
  tick();
})();
