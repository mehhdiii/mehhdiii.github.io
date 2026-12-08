// Theme toggle (remembered per visitor)
(function () {
  const root = document.documentElement;
  const btn = document.querySelector(".theme-toggle");
  try { const t = localStorage.getItem("theme"); if (t) root.dataset.theme = t; } catch (e) {}
  const isDark = () => root.dataset.theme
    ? root.dataset.theme === "dark"
    : window.matchMedia("(prefers-color-scheme: dark)").matches;
  const paint = () => { if (btn) { btn.textContent = isDark() ? "☀" : "☾"; btn.setAttribute("aria-label", isDark() ? "Switch to light theme" : "Switch to dark theme"); } };
  paint();
  if (btn) btn.addEventListener("click", () => {
    root.dataset.theme = isDark() ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
    paint();
  });
})();

// Lane toggle: reorders services / work so the visitor's lane comes first
(function () {
  const buttons = document.querySelectorAll(".lane-toggle button");
  if (!buttons.length) return;
  const apply = (lane) => {
    buttons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lane === lane)));
    document.querySelectorAll("[data-lane]").forEach((el) => {
      if (el.tagName === "BUTTON") return;
      const l = el.dataset.lane;
      let o = 1;
      if (lane === "robotics") o = l === "robotics" ? 0 : l === "both" ? 1 : 2;
      if (lane === "cloud") o = l === "cloud" ? 0 : l === "both" ? 1 : 2;
      el.style.setProperty("--o", o);
    });
    try { localStorage.setItem("lane", lane); } catch (e) {}
  };
  buttons.forEach((b) => b.addEventListener("click", () => {
    apply(b.dataset.lane);
    document.getElementById("services").scrollIntoView();
  }));
  let saved = null;
  try { saved = localStorage.getItem("lane"); } catch (e) {}
  if (saved) apply(saved);
})();

// Year in footer
document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
