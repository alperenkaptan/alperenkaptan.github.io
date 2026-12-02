const turkish = new URLSearchParams(location.search).get("lang") === "tr";
document.documentElement.lang = turkish ? "tr" : "en";

document.addEventListener("DOMContentLoaded", () => {
  const menu = document.querySelector(".languages");
  const summary = menu.querySelector("summary");
  if (turkish) {
    document.querySelector("nav").setAttribute("aria-label", "Ana gezinme");
    document.querySelector("[data-home]").href = "index.html?lang=tr";
    for (const link of document.querySelectorAll("nav [data-tr]")) {
      link.textContent = link.dataset.tr;
      link.search = "?lang=tr";
    }
    summary.setAttribute("aria-label", "Dil seçin");
    summary.querySelector("img").src = "assets/flag-tr.svg";
    summary.querySelector("span").textContent = "TR";
    const title = document.querySelector('[data-language="tr"] h1');
    if (title) document.title = title.textContent + " · SproutQuest";
    const badge = document.querySelector(".badge img");
    if (badge) badge.alt = "Google Play'den indirin";
  }
  document.addEventListener("click", event => {
    if (!menu.contains(event.target)) menu.open = false;
  });
  menu.addEventListener("keydown", event => {
    if (event.key === "Escape" && menu.open) {
      menu.open = false;
      summary.focus();
    }
  });
});
