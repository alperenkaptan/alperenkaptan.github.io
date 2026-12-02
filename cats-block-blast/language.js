const turkish = new URLSearchParams(location.search).get("lang") === "tr";
if (turkish) {
  document.documentElement.lang = "tr";
  document.addEventListener("DOMContentLoaded", () => {
    document.querySelector("[data-home]").href = "index.html?lang=tr";
    const title = document.querySelector('[data-language="tr"] h1');
    if (title) document.title = title.textContent + " · SproutQuest";
    const badge = document.querySelector(".badge img");
    if (badge) badge.alt = "Google Play'den indirin";
  });
}
