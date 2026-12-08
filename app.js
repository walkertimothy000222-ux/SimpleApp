/*
 * SimpleApp UI + scheduling.
 *
 * - Press a button: run that automation once.
 * - Midnight: run every automation once, then wait again.
 * - Nothing here opens a network connection. The only timer is a single
 *   setTimeout to the next local midnight.
 */
(function () {
  const STORE_KEY = "simpleapp.results.v1";
  const RUN_MIN_MS = 650; // short pause so the running state is visible

  const dayKey = (d) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;

  // ---- storage (always try/catch: storage can be blocked or empty) ----
  function load() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch { return {}; }
  }
  function save(data) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(data)); } catch { /* ignore */ }
  }

  // ---- UI ----
  const mount = document.getElementById("automations");
  const template = document.getElementById("time-card");
  const cards = new Map();

  function buildTicks(group) {
    const frag = document.createDocumentFragment();
    for (let i = 0; i < 60; i++) {
      const major = i % 5 === 0;
      const a = (i / 60) * Math.PI * 2;
      const r1 = major ? 86 : 90, r2 = 94;
      const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
      line.setAttribute("x1", 110 + Math.sin(a) * r1);
      line.setAttribute("y1", 110 - Math.cos(a) * r1);
      line.setAttribute("x2", 110 + Math.sin(a) * r2);
      line.setAttribute("y2", 110 - Math.cos(a) * r2);
      if (major) line.setAttribute("class", "major");
      frag.appendChild(line);
    }
    group.appendChild(frag);
  }

  function setState(card, state, label) {
    card.el.dataset.state = state;
    card.status.textContent = label;
    card.button.disabled = state === "running";
  }

  function describeLastRun(entry) {
    if (!entry) return "Never run";
    const when = new Date(entry.ranAt).toLocaleString(undefined, {
      weekday: "short", hour: "numeric", minute: "2-digit",
    });
    const how = { button: "by button", midnight: "at midnight", "catch-up": "catch-up" }[entry.trigger] || "";
    return `Last run ${when}${how ? " · " + how : ""}`;
  }

  function render(card, entry) {
    const r = entry && entry.result;
    if (r) {
      card.hm.textContent = r.hm;
      card.sec.textContent = r.sec;
      card.ampm.textContent = r.ampm;
      card.date.textContent = r.date;
      card.facts.zone.textContent = r.zone;
      card.facts.progress.textContent = r.progressText;
      card.facts.untilMidnight.textContent = r.untilMidnight;
      card.fill.style.strokeDashoffset = String(100 - r.dayProgress * 100);
    }
    card.lastRun.textContent = describeLastRun(entry);
  }

  function buildCard(automation) {
    const el = template.content.firstElementChild.cloneNode(true);
    el.querySelector(".card-title").textContent = automation.name;
    el.querySelector(".card-desc").textContent = automation.description;
    buildTicks(el.querySelector(".ticks"));

    const card = {
      el,
      automation,
      status: el.querySelector(".status b"),
      button: el.querySelector(".run"),
      hm: el.querySelector(".hm"),
      sec: el.querySelector(".sec"),
      ampm: el.querySelector(".ampm"),
      date: el.querySelector(".date"),
      fill: el.querySelector(".ring-fill"),
      lastRun: el.querySelector(".last-run"),
      facts: {
        zone: el.querySelector('[data-fact="zone"]'),
        progress: el.querySelector('[data-fact="progress"]'),
        untilMidnight: el.querySelector('[data-fact="untilMidnight"]'),
      },
    };
    card.button.addEventListener("click", () => runAutomation(card, "button"));
    cards.set(automation.id, card);
    mount.appendChild(el);
    return card;
  }

  // ---- running ----
  async function runAutomation(card, trigger) {
    if (card.el.dataset.state === "running") return;
    setState(card, "running", "Running");
    const started = Date.now();
    try {
      const result = await Promise.resolve(card.automation.run());
      const wait = RUN_MIN_MS - (Date.now() - started);
      if (wait > 0) await new Promise((res) => setTimeout(res, wait));

      const entry = { ranAt: new Date().toISOString(), trigger, result };
      const data = load();
      data[card.automation.id] = entry;
      save(data);

      render(card, entry);
      setState(card, "ok", "Done");
      card.el.classList.remove("flash");
      void card.el.offsetWidth; // restart the animation
      card.el.classList.add("flash");
    } catch (err) {
      console.error(err);
      setState(card, "error", "Failed");
    }
  }

  function runAll(trigger) {
    cards.forEach((card) => runAutomation(card, trigger));
  }

  // ---- scheduling: one timer to the next local midnight, no polling ----
  let midnightTimer = null;
  function scheduleMidnight() {
    clearTimeout(midnightTimer);
    const now = new Date();
    const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0, 0);
    midnightTimer = setTimeout(() => {
      runAll("midnight");
      scheduleMidnight();
    }, next - now);
  }

  // If the page was closed or the computer slept through midnight, refresh once on return.
  function catchUp() {
    const data = load();
    const today = dayKey(new Date());
    cards.forEach((card) => {
      const entry = data[card.automation.id];
      if (!entry || dayKey(new Date(entry.ranAt)) !== today) runAutomation(card, "catch-up");
    });
  }

  // ---- start ----
  const saved = load();
  window.SimpleApp.automations.forEach((a) => {
    const card = buildCard(a);
    render(card, saved[a.id]);
  });
  catchUp();
  scheduleMidnight();
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) { catchUp(); scheduleMidnight(); }
  });
})();
