/* KAT.exe — modern y2k interactions */

(() => {
  // ── Boot sequence ─────────────────────────────
  const boot = document.getElementById("boot");
  const bootLog = document.getElementById("bootLog");
  const bootMessages = [
    "initializing…",
    "loading sparkle.dll…",
    "polishing chrome…",
    "calibrating holo gradient…",
    "summoning frutiger aero…",
    "ready.",
  ];
  let bootIdx = 0;
  const bootTick = setInterval(() => {
    bootIdx = (bootIdx + 1) % bootMessages.length;
    bootLog.textContent = bootMessages[bootIdx];
  }, 360);

  window.addEventListener("load", () => {
    setTimeout(() => {
      clearInterval(bootTick);
      bootLog.textContent = "ready.";
      boot.classList.add("is-hidden");
      setTimeout(() => boot.remove(), 800);
    }, 2200);
  });

  // ── Generate stars ────────────────────────────
  const starsEl = document.getElementById("stars");
  if (starsEl) {
    const count = window.matchMedia("(max-width: 760px)").matches ? 60 : 120;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      const s = document.createElement("i");
      s.style.left = Math.random() * 100 + "%";
      s.style.top = Math.random() * 100 + "%";
      s.style.animationDelay = Math.random() * 3 + "s";
      s.style.opacity = String(0.4 + Math.random() * 0.6);
      const size = Math.random() < 0.15 ? 3 : Math.random() < 0.4 ? 2 : 1;
      s.style.width = size + "px";
      s.style.height = size + "px";
      frag.appendChild(s);
    }
    starsEl.appendChild(frag);
  }

  // ── Live clock ────────────────────────────────
  const clockEl = document.getElementById("clock");
  const tick = () => {
    if (!clockEl) return;
    const d = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    clockEl.textContent = `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  };
  tick();
  setInterval(tick, 1000);

  // ── Visitor counter (silly, sticky in localStorage) ──
  const visitorEl = document.getElementById("visitors");
  if (visitorEl) {
    const KEY = "kat.visitor";
    let n = parseInt(localStorage.getItem(KEY) || "0", 10);
    if (!n) n = 1337 + Math.floor(Math.random() * 8888);
    n += 1;
    localStorage.setItem(KEY, String(n));
    visitorEl.textContent =
      "visitor #" + n.toLocaleString("en-US").padStart(7, "0");
  }

  // ── Sparkle cursor trail ──────────────────────
  const sparkleHost = document.getElementById("sparkles");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let lastSparkle = 0;

  const spawnSparkle = (x, y) => {
    if (!sparkleHost) return;
    const el = document.createElement("span");
    el.className = "sparkle";
    const size = 10 + Math.random() * 18;
    el.style.left = x - size / 2 + "px";
    el.style.top = y - size / 2 + "px";
    el.style.width = size + "px";
    el.style.height = size + "px";
    el.style.transform = `rotate(${Math.random() * 360}deg)`;
    sparkleHost.appendChild(el);
    setTimeout(() => el.remove(), 850);
  };

  if (!reduceMotion) {
    window.addEventListener("pointermove", (e) => {
      const now = performance.now();
      if (now - lastSparkle < 40) return; // throttle
      lastSparkle = now;
      // skip when hovering form fields so it doesn't get in the way
      const tag = (e.target instanceof Element ? e.target.tagName : "") || "";
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      spawnSparkle(e.clientX, e.clientY);
    });

    window.addEventListener("click", (e) => {
      // celebratory burst
      for (let i = 0; i < 8; i++) {
        const dx = (Math.random() - 0.5) * 80;
        const dy = (Math.random() - 0.5) * 80;
        setTimeout(() => spawnSparkle(e.clientX + dx, e.clientY + dy), i * 25);
      }
    });
  }

  // ── Form handler (no real backend) ────────────
  window.subscribe = (form) => {
    const msg = document.getElementById("formMsg");
    const email = form.email.value.trim();
    if (!msg) return;
    msg.style.color = "var(--lime)";
    msg.textContent = `★ burning to CD for ${email} … see you in 56k!`;
    form.reset();
  };
})();
