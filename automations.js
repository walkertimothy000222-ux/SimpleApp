/*
 * Automations registry.
 *
 * Each automation is { id, name, description, run() }.
 * run() returns a plain, JSON-safe object that gets saved and shown in the UI.
 *
 * RULE: networks are never left open. An automation that needs the internet
 * must open its request inside run(), give it a timeout, and finish before
 * returning. No polling, no sockets, no listeners.
 */
(function () {
  const pad = (n) => String(n).padStart(2, "0");

  function formatDuration(ms) {
    const total = Math.max(0, Math.round(ms / 1000));
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    return h > 0 ? `${h}h ${pad(m)}m` : `${m}m ${pad(total % 60)}s`;
  }

  // Automation 1: look at the time. Uses only the local clock, so it needs no network at all.
  const lookAtTheTime = {
    id: "time",
    name: "Look at the time",
    description: "Takes a snapshot of the current time and how far through the day we are.",
    run() {
      const now = new Date();
      const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const nextMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
      const dayProgress = (now - startOfDay) / (nextMidnight - startOfDay);

      const parts = new Intl.DateTimeFormat(undefined, {
        hour: "numeric", minute: "2-digit", second: "2-digit", hour12: true,
      }).formatToParts(now);
      const get = (type) => (parts.find((p) => p.type === type) || {}).value || "";

      return {
        hm: `${get("hour")}:${get("minute")}`,
        sec: `:${get("second")}`,
        ampm: get("dayPeriod").toUpperCase(),
        date: new Intl.DateTimeFormat(undefined, {
          weekday: "long", month: "long", day: "numeric", year: "numeric",
        }).format(now),
        zone: Intl.DateTimeFormat().resolvedOptions().timeZone || "Local",
        dayProgress,
        progressText: `${(dayProgress * 100).toFixed(1)}%`,
        untilMidnight: formatDuration(nextMidnight - now),
      };
    },
  };

  window.SimpleApp = window.SimpleApp || {};
  window.SimpleApp.automations = [lookAtTheTime];
})();
