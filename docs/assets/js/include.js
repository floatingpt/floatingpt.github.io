// Lightweight "include" system so header/footer live in one place
// (partials/header.html, partials/footer.html) without a build step.
//
// NOTE: fetch() requires the site to be served over http(s) — this
// works on GitHub Pages, but will NOT work opening index.html
// directly from the filesystem (file://). Use a local server
// (e.g. `python3 -m http.server`) when previewing locally.

(async function includePartials() {
  const slots = document.querySelectorAll("[data-include]");
  await Promise.all(
    Array.from(slots).map(async (el) => {
      const src = el.getAttribute("data-include");
      try {
        const res = await fetch(src);
        if (!res.ok) throw new Error(`${src}: ${res.status}`);
        el.innerHTML = await res.text();
      } catch (err) {
        console.error("Include failed:", err);
        el.innerHTML = `<p style="font-family:monospace;color:#b23a2e;">Failed to load ${src}</p>`;
      }
    })
  );
  document.dispatchEvent(new Event("partials:loaded"));
})();
