(() => {
  // src/js/main.js
  function startRandomCounter() {
    const el = document.getElementById("random-counter");
    if (!el)
      return;
    function update() {
      el.textContent = Math.floor(Math.random() * (20200 - 19700 + 1)) + 19700;
    }
    update();
    setInterval(update, 5e3);
  }
  document.addEventListener("DOMContentLoaded", startRandomCounter);
  var html = document.documentElement;
  var brand = html.getAttribute("data-brand") || "default";
  var faviconPath = `/images/favicon-${brand}.ico`;
  var favicon = document.querySelector('link[rel="icon"]');
  if (!favicon) {
    favicon = document.createElement("link");
    favicon.rel = "icon";
    document.head.appendChild(favicon);
  }
  favicon.href = faviconPath;
  window.addEventListener("DOMContentLoaded", () => {
    fetch("/brands.txt").then((resp) => resp.text()).then((text) => {
      const brands = text.split("\n").map((b) => b.trim()).filter((b) => b && !b.startsWith("//"));
      const html2 = document.documentElement;
      let brand2 = html2.getAttribute("data-brand");
      if (brands.includes(brand2)) {
        let formatted = brand2.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());
        const logo = document.querySelector(".logo");
        if (logo) {
          logo.textContent = formatted;
        }
      }
    });
    const viewer = document.querySelector("spline-viewer");
    if (viewer && viewer.shadowRoot) {
      const logo = viewer.shadowRoot.querySelector("#logo");
      if (logo) {
        logo.style.display = "none";
      }
    }
  });
})();
