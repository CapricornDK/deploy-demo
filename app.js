const THEMES = ["green", "blue", "maroon", "light"];

function next(count) {
  return count + 1;
}

// अनजान नाम आए तो पहली theme
function validTheme(name) {
  return THEMES.includes(name) ? name : THEMES[0];
}

if (typeof document !== "undefined") {
  let count = 0;
  document.getElementById("btn").addEventListener("click", () => {
    count = next(count);
    document.getElementById("count").textContent = count;
  });

  const picks = document.querySelectorAll("[data-pick]");
  const applyTheme = (name) => {
    const theme = validTheme(name);
    document.documentElement.dataset.theme = theme;
    picks.forEach((b) => b.setAttribute("aria-pressed", b.dataset.pick === theme));
  };

  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch {}
  applyTheme(saved);

  picks.forEach((b) => b.addEventListener("click", () => {
    applyTheme(b.dataset.pick);
    try { localStorage.setItem("theme", b.dataset.pick); } catch {}
  }));
}

if (typeof module !== "undefined") {
  module.exports = { next, validTheme };
}
